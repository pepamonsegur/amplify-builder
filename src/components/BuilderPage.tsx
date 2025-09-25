import { Builder, builder } from '@builder.io/react';
import { useEffect, useState } from 'react';

// Initialize Builder with your API key
const BUILDER_API_KEY = process.env.VITE_BUILDER_API_KEY || 'your-builder-api-key';

// Initialize Builder
builder.init(BUILDER_API_KEY);

interface BuilderPageProps {
  model?: string;
  url?: string;
  [key: string]: any;
}

export const BuilderPage = ({ model = 'page', url, ...props }: BuilderPageProps) => {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Fetch content from Builder
        const content = await builder
          .get(model, {
            url: url || window.location.pathname,
            ...props
          })
          .toPromise();
        
        setContent(content);
      } catch (err) {
        console.error('Error fetching Builder content:', err);
        setError('Failed to load content');
      } finally {
        setLoading(false);
      }
    };

    fetchContent();
  }, [model, url, props]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (!content) {
    return <div>No content found</div>;
  }

  return (
    <Builder
      model={model}
      content={content}
      {...props}
    />
  );
};

export default BuilderPage;
