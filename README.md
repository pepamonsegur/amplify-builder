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
npm run dev

🛠 Tech Stack
	•	React + TypeScript
	•	Vite
	•	Radix UI
	•	CSS Modules
	•	Swiper.js


Deployment Guide

Local Development

To run a specific festival locally:

- npm run dev:{site-name}

Example:

- npm run dev:hospitality

Visit the site at:

- http://localhost:3000/{site-name}/

Local Build

To build a specific festival:

- npm run build:{site-name} 

Make sure is first added to package.json

Example:

- npm run build:hospitality


Run the ESLint linter:

- npm run lint


Deploy to Firebase (CI/CD)

You don’t deploy manually — it's handled by GitHub Actions.

Push to main git push origin main→ deploys to https://{site-name}-node.web.app

Push to develop git push orugin develop→ deploys to https://{site-name}-node-staging.web.app

Make sure:

The site name exists in AppRouter.tsx

package.json includes:

"build:{site-name}": "tsc -b && SITE_NAME={site-name} vite build"
