import { Builder } from '@builder.io/react';
import { useEffect, useState } from 'react';
import builder from '../builder.config';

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
    return (
      <div style={{ 
        padding: '2rem', 
        textAlign: 'center', 
        fontFamily: 'Arial, sans-serif',
        maxWidth: '600px',
        margin: '0 auto',
        lineHeight: '1.6'
      }}>
        <h1 style={{ color: '#333', marginBottom: '1rem' }}>🚀 Builder.io Integration Ready!</h1>
        <p style={{ color: '#666', marginBottom: '1.5rem' }}>
          Your Builder.io integration is working correctly. Here's what you can do next:
        </p>
        <div style={{ 
          textAlign: 'left', 
          backgroundColor: '#f5f5f5', 
          padding: '1.5rem', 
          borderRadius: '8px',
          marginBottom: '1.5rem'
        }}>
          <h3 style={{ marginTop: '0', color: '#333' }}>Next Steps:</h3>
          <ol style={{ color: '#555' }}>
            <li>Go to your <a href="https://builder.io" target="_blank" style={{ color: '#007bff' }}>Builder.io dashboard</a></li>
            <li>Create a new page with model "page"</li>
            <li>Set the URL path to match your current local route</li>
            <li>Add some content (text, images, components)</li>
            <li>Publish the page</li>
          </ol>
        </div>
        <p style={{ color: '#888', fontSize: '0.9rem' }}>
          Once you create and publish a page in Builder.io, it will replace this message.
        </p>
      </div>
    );
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (!content) {
    return (
      <div style={{ 
        padding: '2rem', 
        textAlign: 'center', 
        fontFamily: 'Arial, sans-serif',
        maxWidth: '600px',
        margin: '0 auto',
        lineHeight: '1.6'
      }}>
        <h1 style={{ color: '#333', marginBottom: '1rem' }}>📝 No Builder.io Content Found</h1>
        <p style={{ color: '#666', marginBottom: '1.5rem' }}>
          No page was found for the current URL. Here's how to fix this:
        </p>
        <div style={{ 
          textAlign: 'left', 
          backgroundColor: '#fff3cd', 
          padding: '1.5rem', 
          borderRadius: '8px',
          marginBottom: '1.5rem',
          border: '1px solid #ffeaa7'
        }}>
          <h3 style={{ marginTop: '0', color: '#856404' }}>Quick Fix:</h3>
          <ol style={{ color: '#856404' }}>
            <li>Go to your <a href="https://builder.io" target="_blank" style={{ color: '#007bff' }}>Builder.io dashboard</a></li>
            <li>Create a new page with model "page"</li>
            <li>Set the URL path to: <code style={{ backgroundColor: '#f8f9fa', padding: '2px 4px', borderRadius: '3px' }}>{window.location.pathname}</code></li>
            <li>Add content and publish</li>
          </ol>
        </div>
        <p style={{ color: '#888', fontSize: '0.9rem' }}>
          Current URL: <code style={{ backgroundColor: '#f8f9fa', padding: '2px 4px', borderRadius: '3px' }}>{window.location.pathname}</code>
        </p>
      </div>
    );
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
