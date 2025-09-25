# Builder.io Integration Setup

This project now includes Builder.io integration for visual page building capabilities.

## Setup Instructions

### 1. Get Your Builder.io API Key

1. Sign up for a free account at [builder.io](https://builder.io)
2. Create a new space or use an existing one
3. Go to your account settings and copy your API key
4. Create a `.env` file in your project root (copy from `env.example`)
5. Add your API key: `VITE_BUILDER_API_KEY=your_actual_api_key_here`

### 2. Available Components

#### BuilderComponent
A basic Builder component for rendering Builder content:

```tsx
import BuilderComponent from '@/components/BuilderComponent';

<BuilderComponent 
  model="page" 
  content={content} 
/>
```

#### BuilderPage
A page component that automatically fetches Builder content:

```tsx
import BuilderPage from '@/components/BuilderPage';

<BuilderPage 
  model="page" 
  url="/your-page-url" 
/>
```

### 3. Usage Examples

#### In Your Festival Apps
You can now use Builder in any of your festival apps. For example, in the template festival:

```tsx
// Use the Builder-enabled version
import BuilderTemplate from './BuilderApp';

// Or add Builder components to existing apps
import BuilderPage from '@/components/BuilderPage';

// In your component
<BuilderPage model="page" url={window.location.pathname} />
```

#### Custom Data
You can pass custom data to Builder components:

```tsx
<BuilderPage 
  model="page" 
  url="/festival-page"
  data={{
    festival: 'boomtown',
    config: configData
  }}
/>
```

### 4. Builder.io Models

You can create different content models in Builder.io:

- **Page**: For full page layouts
- **Component**: For reusable components
- **Section**: For page sections

### 5. Development

To use Builder in development:

1. Make sure your `.env` file has the correct API key
2. Start your development server: `npm run dev`
3. Create content in your Builder.io dashboard
4. The Builder components will automatically fetch and render the content

### 6. Production

For production builds, make sure to:

1. Set the `VITE_BUILDER_API_KEY` environment variable in your deployment environment
2. Build your project: `npm run build`
3. The Builder content will be fetched at runtime

## Next Steps

1. Set up your Builder.io account and get your API key
2. Create your first page in Builder.io
3. Test the integration in your development environment
4. Start building visual pages for your festivals!

## Troubleshooting

- Make sure your API key is correct
- Check that your Builder.io space is set up correctly
- Verify that content exists in Builder.io for the URLs you're trying to render
- Check the browser console for any error messages
