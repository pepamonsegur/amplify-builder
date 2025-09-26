# Amplify Builder

A multi-festival Builder.io platform with shared component architecture for scalable festival management.

## 🏗️ Architecture

This project uses a **monorepo structure** with shared Builder.io components:

```
amplify-builder/
├── packages/
│   └── builder-shared/          # Shared Builder.io components
├── festivals/
│   ├── elrow/                   # Elrow festival (Next.js)
│   └── [future-festivals]/      # Additional festivals
├── src/                         # Main app components
└── package.json                 # Workspace configuration
```

## 🚀 Quick Start

### 1. Install Dependencies

```bash
# Install all dependencies (main + workspaces)
npm run install:all

# Or install individually
npm install
cd festivals/elrow && npm install
cd packages/builder-shared && npm install
```

### 2. Set Up Builder.io

1. **Get your API key** from [builder.io](https://builder.io)
2. **Add to `.env` file:**
   ```bash
   VITE_BUILDER_API_KEY=your_api_key_here
   NEXT_PUBLIC_BUILDER_API_KEY=your_api_key_here
   ```

### 3. Use Shared Components

**In any project, after `builder.init()`:**

```typescript
import { registerSharedComponents } from '@amplify-builder/shared';

// Initialize Builder
builder.init('YOUR_API_KEY');

// Register all shared components
registerSharedComponents();
```

**That's it!** All components are now available in Builder.io editor.

## 📦 Available Components

After calling `registerSharedComponents()`, these components are available in Builder.io:

- **Hero** - Hero sections with CTA buttons
- **Footer** - Site footers with social links  
- **Countdown** - Event countdown timers
- **Accordion** - Collapsible content sections
- **Map** - Interactive maps with markers
- **Social** - Social media sharing
- **FloatingCTA** - Floating call-to-action buttons
- **FloatingPill** - Notification pills
- **InfoBlock** - Information display blocks
- **Legal** - Legal content sections
- **OneTicket** - Single ticket display
- **ShareVideo** - Video sharing components
- **SliderWrapper** - Image/content sliders
- **HighlightStairs** - Staircase-style highlights
- **HighlightsCarrousel** - Highlight carousels
- **AccommodationsCarrousel** - Accommodation listings
- **TransportCarrousel** - Transportation options
- **TicketCarrousel** - Ticket listings
- **ArtistCarrousel** - Artist/lineup displays
- **TikTokCarrousel** - Social media content
- **AccommodationModal** - Accommodation booking modals
- **LineupModal** - Artist lineup modals
- **VivenuModal** - Ticket purchasing modals
- **CookieConsent** - GDPR cookie consent

### 4. Start Development Servers

```bash
# Main app (Vite + React)
npm run dev

# Elrow festival (Next.js)
npm run dev:elrow

# Build shared components
npm run build:shared
```

## 🔧 Development Workflow

### Updating Shared Components

1. **Make Changes**
   ```bash
   # Edit components in packages/builder-shared/src/
   ```

2. **Build Package**
   ```bash
   npm run build:shared
   ```

3. **Update Version**
   ```bash
   cd packages/builder-shared
   npm version patch  # or minor, major
   ```

4. **Update Projects**
   ```bash
   # In each project using the shared package
   npm update @amplify-builder/shared
   ```

## 🎪 Adding New Festivals

### Quick Festival Setup

1. **Create festival directory:**
   ```bash
   mkdir festivals/new-festival
   cd festivals/new-festival
   ```

2. **Initialize Next.js:**
   ```bash
   npx create-next-app@latest . --typescript
   ```

3. **Install dependencies:**
   ```bash
   npm install @builder.io/react @builder.io/sdk @amplify-builder/shared
   ```

4. **Add to FestivalRouter.tsx:**
   ```typescript
   {
     name: 'New Festival',
     slug: 'new-festival', 
     description: 'Your festival description',
     port: 3002,
     status: 'active'
   }
   ```

5. **Set up Builder.io:**
   ```typescript
   // pages/[...page].tsx
   import { BuilderComponent, builder } from '@builder.io/react';
   import { registerSharedComponents } from '@amplify-builder/shared';
   
   builder.init(process.env.NEXT_PUBLIC_BUILDER_API_KEY!);
   registerSharedComponents();
   ```

**That's it!** Your new festival is ready with all shared components.

### Festival Development

Each festival runs as an independent Next.js application:

```bash
# Start specific festival
cd festivals/elrow
npm run dev

# Or use workspace commands
npm run dev:elrow
```

## 📁 Project Structure

### Main App (`/`)
- **Framework**: Vite + React
- **Purpose**: Festival hub and main Builder.io content
- **Routes**: `/`, `/festivals`, `/festivals/[festival-name]`

### Festivals (`/festivals/[name]/`)
- **Framework**: Next.js
- **Purpose**: Individual festival websites
- **Features**: Builder.io integration, shared components

### Shared Package (`/packages/builder-shared/`)
- **Purpose**: Reusable Builder.io components
- **Distribution**: NPM workspace or published package
- **Dependencies**: React, React-DOM, @builder.io/react (peer dependencies)

## 🚀 Deployment

### Main App
```bash
npm run build
# Deploy dist/ folder to your hosting platform
```

### Festivals
```bash
cd festivals/elrow
npm run build
# Deploy .next/ folder to Vercel, Netlify, etc.
```

### Shared Package
```bash
cd packages/builder-shared
npm run build
npm publish  # If publishing to NPM
```

## 🔑 Environment Variables

### Main App
```bash
# .env.local
VITE_BUILDER_API_KEY=your_builder_api_key
```

### Festivals
```bash
# festivals/[name]/.env.local
NEXT_PUBLIC_BUILDER_API_KEY=your_builder_api_key
```


## 🤝 Contributing

1. **Fork the repository**
2. **Create feature branch**: `git checkout -b feature/amazing-feature`
3. **Make changes** to shared components or add new festivals
4. **Test thoroughly** across all projects
5. **Commit changes**: `git commit -m 'Add amazing feature'`
6. **Push to branch**: `git push origin feature/amazing-feature`
7. **Open Pull Request**

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: Check this README and inline code comments
- **Issues**: Create GitHub issues for bugs or feature requests
- **Builder.io**: [Builder.io Documentation](https://www.builder.io/docs)

---

**Happy Building! 🎉**
