# Amplify Nodes

Reusable and composable UI nodes for Amplify, built with accessibility in mind, custom design tokens, and mobile-first layout patterns.

## ✨ Features

- Built with **React** + **TypeScript**
- Styled using **CSS Modules** and custom **design tokens**
- Multi-festival support with dynamic routing
- Automated content synchronization with Airtable

## 🛠 Tech Stack

- React + TypeScript
- Vite
- Radix UI
- CSS Modules
- Swiper.js

## 📦 Installation

```bash
npm install

# Copy environment variables template
cp env.example .env.local

# Edit .env.local with your settings
# AIRTABLE_TOKEN=...     # optional, for real data
```

## 🎪 Adding a New Festival

To add a new festival to the project:

1. **Copy the template folder:**

   ```bash
   cp -r src/festivals/template src/festivals/{festival-name}
   ```

2. **Update the copied files:**

   - **App.tsx**: Change the `festival` variable and component name
   - **tokens.css/tokens_light.css**: Update design tokens for your festival
   - **index.html** (optional): Customize the HTML template
   - **main.tsx** (optional): Add festival-specific setup

3. **Add scripts to package.json:**

   ```json
   "dev:{festival-name}": "SITE_NAME={festival-name} vite",
   "build:{festival-name}": "tsc -b && SITE_NAME={festival-name} vite build"
   ```

4. **Update AppRouter.tsx:**

   - Import the new festival component
   - Add a case for the festival name in the switch statement

5. **Update GeneralApp.tsx:**

   - Add a link to the new festival in the navigation

6. **Generate festival config:**

   ```bash
   npm run generate-configs:{festival-name}
   ```

7. **Update deployment workflow:**

   ```bash
   npm run update-workflow
   ```

This will update the GitHub Actions workflow dropdown to include the new festival for manual deployment.

## 🚀 Development

### Local Development

To run a specific festival locally:

```bash
npm run dev:{site-name}
```

**Example:**

```bash
npm run dev:hospitality
```

Visit the site at: <http://localhost:3000/{site-name}/>

### Local Build

To build a specific festival:

```bash
npm run build:{site-name}
```

**Example:**

```bash
npm run build:hospitality
```

To preview the build output:

```bash
npm run preview
```

## 🔍 Quality Assurance

### Type Check & Lint

Run the TypeScript check:

```bash
npm run type-check
```

Run the ESLint linter:

```bash
npm run lint
```

## 📝 Content Management

### Festival Content (JSON)

The content for each festival is managed through Airtable and synchronized automatically.

### Airtable Troubleshooting

**Airtable not returning content?**

- Confirm the Node ID matches the `{festival}-{lang}` format in Airtable

## 🚀 Deployment

### Deploy to Firebase (CI/CD)

You don't deploy locally — it's handled by GitHub Actions.

Changes on `develop` to files within a festival directory are deployed to that site automatically when pushed.
Other deployments can be triggered in GitHub Actions manually.

- `develop` → deploys to `https://{site-name}-node-staging.web.app`
- `main` → deploys to `https://{site-name}-node.web.app` (and any linked custom domains)

**Make sure:**

- The site name exists in `AppRouter.tsx`
- `package.json` includes:

  ```json
  "build:{site-name}": "tsc -b && SITE_NAME={site-name} vite build"
  ```

### Firebase Project Overrides

By default, each festival deploys to its own Firebase project (`amplify-{festival}`). To deploy multiple festivals to the same Firebase project, add an override in `.github/workflows/deploy.yml`:

```yaml
case "$FESTIVAL" in
  "festival-name")
    FIREBASE_PROJECT="target-project"
    ;;
esac
```

**Example:** `hospitalityweekender` deploys to the `amplify-hospitality` Firebase project.

## ✅ Pre-commit Checklist

Before committing your changes:

- [ ] Run `npm run lint`
- [ ] Run `npm run type-check`
- [ ] Build with `npm run build:{site-name}`
- [ ] Verify locally at `http://localhost:3000/{site-name}/`
