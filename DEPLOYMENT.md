# Multi-Site Deployment System

This project implements a deployment infrastructure for multi-site, multi-language festival landing pages with environment-based deployments.

## How It Works

### Pre-Merge Quality Checks

Before any code can be merged, PR checks ensure code quality:

- **Type Checking**: Ensures TypeScript types are correct
- **Linting**: Enforces code style and catches potential issues
- **Build Verification**: Confirms the project builds successfully

These checks run automatically on all pull requests to `main` and `develop` branches.

### Environment-Based Deployment

Deployments are automatically triggered based on the branch:

- **`main` branch** → **Production** environment

  - Deploys to: `{site-name}` (e.g., `trnsmt-node`)
  - URL: `https://{site-name}-{project-id}.web.app`

- **`develop` branch** → **Staging** environment
  - Deploys to: `{site-name}-staging` (e.g., `trnsmt-node-staging`)
  - URL: `https://{site-name}-staging-{project-id}.web.app`

### Automatic Deployment Triggers

Deployments are triggered automatically when:

- Changes are made to a specific festival's files (`src/festivals/{site}/**`)
- Changes are made to shared components (`src/components/**`, `src/design-system/**`)
- **Only from `main` or `develop` branches**

### Deployment Process

1. **Branch Validation**: Ensures deployment only from `main` or `develop`
2. **Environment Detection**: Automatically sets environment based on branch
3. **Change Detection**: GitHub Actions checks if relevant files changed
4. **Quality Checks**: Type checking and linting
5. **Build**: Site-specific builds for all languages
6. **Firebase Site Creation**: Automatically creates hosting site if it doesn't exist
7. **Deployment**: Firebase hosting deployment to environment-specific site

## Environment Variables

- `SITE_NAME`: The festival site to build (e.g., "trnsmt")
- `SITE_LANGUAGE`: The language to build (e.g., "en", "es", "fr")

## Adding New Sites

### 1. Create Festival Structure

The development team creates:

```
src/festivals/{site-name}/
├── {lang1}/
│   ├── App.tsx
│   └── config.json
├── {lang2}/
│   ├── App.tsx
│   └── config.json
└── ...
```

### 2. Add Build Scripts

Add to `package.json` (one script per language):

```json
{
  "build:{site}-{lang1}": "SITE_NAME={site} SITE_LANGUAGE={lang1} vite build",
  "build:{site}-{lang2}": "SITE_NAME={site} SITE_LANGUAGE={lang2} vite build"
}
```

**Example for TRNSMT (EN/ES):**

```json
{
  "build:trnsmt-en": "SITE_NAME=trnsmt SITE_LANGUAGE=en vite build",
  "build:trnsmt-es": "SITE_NAME=trnsmt SITE_LANGUAGE=es vite build"
}
```

### 3. Set Up Firebase Service Account

1. Go to Firebase Console → Project Settings → Service Accounts
2. Click "Generate new private key"
3. Download the JSON file
4. Go to GitHub repository → Settings → Secrets and variables → Actions
5. Create new secret: `FIREBASE_SERVICE_ACCOUNT_{SITE_UPPER}`
6. Paste the entire JSON content as the secret value

### 4. Update Firebase Configuration

Add the new site target to `firebase.json`:

```json
{
  "hosting": [
    {
      "target": "{site-name}",
      "public": "dist/{site-name}",
      "ignore": ["firebase.json", "**/.*", "**/node_modules/**"],
      "i18n": {
        "root": "/"
      },
      "rewrites": [
        {
          "source": "**",
          "destination": "/index.html"
        }
      ]
    }
  ],
  "targets": {
    "{site-name}": {
      "hosting": {
        "{site-name}": ["amplify-{site-name}"]
      }
    }
  }
}
```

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

jobs:
  deploy:
    uses: ./.github/workflows/deploy-site.yml
    with:
      site-name: {site-name}-node
      firebase-project: amplify-{site-name}
      firebase-service-account: ${{ secrets.FIREBASE_SERVICE_ACCOUNT_{SITE_UPPER} }}
      languages: {lang1},{lang2},...
```

## Environment Management

### Production Environment

- **Branch**: `main`
- **Site Name**: `{site-name}` (e.g., `trnsmt-node`)
- **Purpose**: Live production site
- **URL Pattern**: `https://{site-name}-{project-id}.web.app`

### Staging Environment

- **Branch**: `develop`
- **Site Name**: `{site-name}-staging` (e.g., `trnsmt-node-staging`)
- **Purpose**: Testing and preview
- **URL Pattern**: `https://{site-name}-staging-{project-id}.web.app`

### Automatic Site Creation

The deployment workflow automatically creates Firebase hosting sites for both environments:

- Production site: `{site-name}`
- Staging site: `{site-name}-staging`

## Troubleshooting

### Build Failures

- Check that all required environment variables are set
- Verify the site exists in the directory structure

### Deployment Failures

- Verify Firebase service account credentials
- Check that the Firebase project exists
- Ensure deployment is only triggered from `main` or `develop` branches

### Environment Issues

- **Wrong environment**: Ensure you're pushing to the correct branch (`main` for production, `develop` for staging)
- **Site not found**: The workflow automatically creates sites, but verify Firebase project permissions
- **URL not working**: Check that the site was created successfully in Firebase Console
