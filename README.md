# Amplify Nodes

Reusable and composable UI nodes for Amplify, built with accessibility in mind, custom design tokens, and mobile-first layout patterns.

## ✨ Features

- Built with **React** + **TypeScript**
- Styled using **CSS Modules** and custom **design tokens**

## 📦 Installation

```bash
git clone https://github.com/your-username/amplify-nodes.git
cd amplify-nodes
npm install

# Copy environment variables template
cp env.example .env.local

# Edit .env.local with your settings
# AIRTABLE_TOKEN=...     # optional, for real data

npm run dev

🛠 Tech Stack
 • React + TypeScript
 • Vite
 • Radix UI
 • CSS Modules
 • Swiper.js


Deployment guide

Local Development
To run a specific festival locally:

npm run dev:{site-name}

Example:
npm run dev:hospitality

Visit the site at:
http://localhost:3000/{site-name}/


⸻

🔨 Local Build
To build a specific festival:

npm run build:{site-name}

Example:
npm run build:hospitality

To preview the build output:
npm run preview


⸻

Type Check & Lint

Run the TypeScript check:
npm run type-check

Run the ESLint linter:
npm run lint

Modify Festival Content (JSON)

The content for each language Airtable


Deploy to Firebase (CI/CD)

You don’t deploy manually — it’s handled by GitHub Actions.

 • Push to main → deploys to https://{site-name}-node.web.app
 • Push to develop → deploys to https://{site-name}-node-staging.web.app

Make sure:
 • The site name exists in AppRouter.tsx
 • package.json includes:

"build:{site-name}": "tsc -b && SITE_NAME={site-name} vite build"


⸻

Airtable not returning content?
 • Confirm the Node ID matches the {festival}-{lang} format in Airtable

⸻

Done Checklist Before Commit
 • Run npm run lint
 • Run npm run type-check
 • Build with npm run build:{site-name}
 • Verify locally at http://localhost:3000/{site-name}/

