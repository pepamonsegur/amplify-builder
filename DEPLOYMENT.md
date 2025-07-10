# Multi-Site Deployment System

This project implements a deployment infrastructure for multi-site festival landing pages with environment-based deployments and complete site isolation.

## How It Works

### Environment-Based Deployment

Deployments are automatically triggered based on the branch:

- **`main` branch** → **Production** environment
  - Deploys to: `{site-name}-node` (e.g., `festival-node`)
  - URL: `https://{site-name}-node.web.app`

- **`develop` branch** → **Staging** environment
  - Deploys to: `{site-name}-node-staging` (e.g., `festival-node-staging`)
  - URL: `https://{site-name}-node-staging.web.app`

### Complete Site Isolation

Each festival site is completely isolated:

- **No cross-festival references** in production builds
- **Language routing handled internally** by each festival
- **Separate bundles** for each festival site
- **Independent deployment** to separate domains

### Automatic Deployment Triggers

Deployments are triggered when changes are made to:

- Festival-specific files (`src/festivals/{site}/**`)
- Shared components (`src/components/**`, `src/design-system/**`)
- Deployment workflow files

**Only from `main` or `develop` branches**

### Deployment Process

1. **Environment Detection**: Sets environment based on branch
2. **Change Detection**: Checks if relevant files changed
3. **Quality Checks**: Type checking and linting
4. **Build**: Site-specific builds with complete isolation
5. **Firebase Site Creation**: Creates hosting site if it doesn't exist
6. **Deployment**: Firebase hosting deployment to environment-specific site

## Adding New Sites

### 1. Create Festival Structure

```
src/festivals/{site-name}/
├── App.tsx                    # Festival router
├── {lang1}/
│   ├── App.tsx               # Language-specific app
│   └── config.json           # Language-specific config
├── {lang2}/
│   ├── App.tsx               # Language-specific app
│   └── config.json           # Language-specific config
└── ...
```

### 2. Add Build Script

Add to `package.json`:

```json
{
  "build:{site-name}": "SITE_NAME={site-name} vite build"
}
```

### 3. Update Main Router

Add the festival to `src/AppRouter.tsx`:

```typescript
// Add import at the top
import NewFestivalApp from "./festivals/{site-name}/App";

// Add to production mode (before the development check)
if (siteName === '{site-name}') {
  return (
    <Routes>
      <Route path="/*" element={<NewFestivalApp />} />
    </Routes>
  );
}

// Add to development routes (after the production check)
<Route path="/{site-name}/*" element={<NewFestivalApp />} />
```

### 4. Set Up Firebase Service Account

1. Go to Firebase Console → Project Settings → Service Accounts
2. Click "Generate new private key"
3. Go to GitHub repository → Settings → Secrets and variables → Actions
4. Create secret: `FIREBASE_SERVICE_ACCOUNT_{SITE_UPPER}`
5. Paste the JSON content

### 5. Create Deployment Workflow

Create `.github/workflows/deploy-{site-name}.yml`:

```yaml
name: Deploy {Site Name} Node
on:
  push:
    branches:
      - main
      - develop
    paths:
      - 'src/festivals/{site-name}/**'
      - 'src/components/**'
      - 'src/design-system/**'
      - '.github/workflows/deploy-{site-name}.yml'
      - '.github/workflows/deploy-site.yml'

jobs:
  deploy:
    uses: ./.github/workflows/deploy-site.yml
    with:
      site-name: {site-name}
      firebase-project: amplify-{site-name}
    secrets:
      FIREBASE_SERVICE_ACCOUNT: ${{ secrets.FIREBASE_SERVICE_ACCOUNT_{SITE_UPPER} }}
      SLACK_WEBHOOK_URL: ${{ secrets.SLACK_WEBHOOK_URL }}
```

## Environment Variables

- `SITE_NAME`: The festival site to build (e.g., "festival")
- `NODE_ENV`: Environment mode ("development" or "production")
- `AIRTABLE_TOKEN`: Airtable API token for fetching festival configurations
- `AIRTABLE_BASE_ID`: Airtable base ID containing festival data
- `AIRTABLE_TABLE_NAME`: Airtable table name for festival configurations

## Configuration Generation

The system uses Airtable to manage festival configurations. Config generation behavior depends on the environment:

### Development Environment

- **Sample data allowed**: If Airtable credentials are missing, sample configurations are generated
- **Fallback behavior**: Script continues with placeholder data for development purposes
- **Usage**: `NODE_ENV=development npm run generate-configs`

### Production Environment  

- **Sample data forbidden**: Missing Airtable credentials cause the script to fail
- **Required variables**: `AIRTABLE_TOKEN`, `AIRTABLE_BASE_ID`, `AIRTABLE_TABLE_NAME`
- **Failure handling**: Script exits with error code 1 if configuration cannot be generated
- **Usage**: `NODE_ENV=production npm run generate-configs`

### Configuration Files

Generated configurations are stored in `src/configs/{festival}-{language}.json` and contain:

- Hero section (title, subtitle, images, CTAs)
- Artist information and lineup
- Ticket configurations
- Accommodation and transport details
- SEO metadata
- Social media links
- Legal information

## Build Output Structure

```
dist/
└── {site-name}/          # Deploy to {site-name}-node.web.app
    ├── index.html
    ├── assets/
    └── ...
```

## URL Structure

### Development

- `http://localhost:3000/` - Festival selector
- `http://localhost:3000/{site-name}/` - Festival (redirects to /en)
- `http://localhost:3000/{site-name}/en` - Festival English
- `http://localhost:3000/{site-name}/es` - Festival Spanish

### Production

- `https://{site-name}-node.web.app/` - Festival (redirects to /en)
- `https://{site-name}-node.web.app/en` - Festival English
- `https://{site-name}-node.web.app/es` - Festival Spanish

## Troubleshooting

### Build Failures

- Check environment variables are set correctly
- Verify site exists in directory structure
- Ensure all language-specific files exist

### Deployment Failures

- Verify Firebase service account credentials
- Check Firebase project exists
- Ensure deployment from `main` or `develop` branches only

### Environment Issues

- **Wrong environment**: Push to correct branch (`main` for production, `develop` for staging)
- **Site not found**: Workflow creates sites automatically, verify Firebase permissions
- **URL not working**: Check site was created in Firebase Console

### Configuration Generation Issues

- **Missing Airtable credentials in production**: Set `AIRTABLE_TOKEN`, `AIRTABLE_BASE_ID`, and `AIRTABLE_TABLE_NAME` environment variables
- **Sample data in production**: Ensure `NODE_ENV=production` and all Airtable variables are configured
- **Config generation fails**: Check Airtable API permissions and table structure
- **Development fallback not working**: Verify `NODE_ENV=development` is set for local development

### Isolation Issues

- **Cross-festival contamination**: Verify build only includes target festival files
- **Bundle size**: Check that other festivals are excluded from production builds
