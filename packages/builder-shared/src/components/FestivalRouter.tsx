import React from 'react';

interface Festival {
  name: string;
  slug: string;
  description: string;
  port?: number;
  status: 'active' | 'coming-soon' | 'maintenance';
}

const festivals: Festival[] = [
  {
    name: 'Elrow',
    slug: 'elrow',
    description: 'Electronic music festival with immersive experiences',
    port: 3000,
    status: 'active'
  },
  // Add more festivals here as you create them
  // {
  //   name: 'Tomorrowland',
  //   slug: 'tomorrowland',
  //   description: 'World\'s largest electronic music festival',
  //   port: 3001,
  //   status: 'coming-soon'
  // }
];

export const FestivalRouter: React.FC = () => {
  const pathname = window.location.pathname;
  const pathParts = pathname.split('/').filter(Boolean);
  
  // Check if this is a festival route
  if (pathParts[0] === 'festivals' && pathParts.length > 1) {
    const festivalSlug = pathParts[1];
    const festival = festivals.find(f => f.slug === festivalSlug);
    
    if (!festival) {
      return (
        <div style={{ padding: '2rem', textAlign: 'center' }}>
          <h1>❌ Festival Not Found</h1>
          <p>The festival "{festivalSlug}" doesn't exist.</p>
          <a href="/" style={{ color: '#007bff' }}>← Back to Home</a>
        </div>
      );
    }
    
    if (festival.status === 'coming-soon') {
      return (
        <div style={{ padding: '2rem', textAlign: 'center' }}>
          <h1>🚧 {festival.name} Festival</h1>
          <p>This festival is coming soon!</p>
          <p>{festival.description}</p>
          <a href="/" style={{ color: '#007bff' }}>← Back to Home</a>
        </div>
      );
    }
    
    if (festival.status === 'maintenance') {
      return (
        <div style={{ padding: '2rem', textAlign: 'center' }}>
          <h1>🔧 {festival.name} Festival</h1>
          <p>This festival is currently under maintenance.</p>
          <a href="/" style={{ color: '#007bff' }}>← Back to Home</a>
        </div>
      );
    }
    
    // Active festival - redirect to its own app
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h1>🎪 {festival.name} Festival</h1>
        <p>{festival.description}</p>
        <div style={{ 
          marginTop: '2rem', 
          padding: '1.5rem', 
          backgroundColor: '#f8f9fa', 
          borderRadius: '8px',
          textAlign: 'left'
        }}>
          <h3>🎯 Access the Festival:</h3>
          <p>This festival runs on its own Next.js application.</p>
          {festival.port && (
            <p>
              <strong>Local URL:</strong> 
              <a href={`http://localhost:${festival.port}`} target="_blank" rel="noopener noreferrer" style={{ color: '#007bff', marginLeft: '0.5rem' }}>
                http://localhost:{festival.port}
              </a>
            </p>
          )}
          <p style={{ marginTop: '1rem', color: '#666' }}>
            <em>Make sure the festival development server is running!</em>
          </p>
        </div>
        <div style={{ marginTop: '2rem' }}>
          <a href="/" style={{ color: '#007bff', marginRight: '1rem' }}>← Back to Home</a>
          <a href="/festivals" style={{ color: '#007bff' }}>View All Festivals</a>
        </div>
      </div>
    );
  }
  
  // Show festival list
  if (pathParts[0] === 'festivals') {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h1>🎪 Festival Hub</h1>
        <p>Choose a festival to explore:</p>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '1rem', 
          marginTop: '2rem' 
        }}>
          {festivals.map(festival => (
            <div key={festival.slug} style={{
              padding: '1.5rem',
              border: '1px solid #ddd',
              borderRadius: '8px',
              textAlign: 'left',
              backgroundColor: festival.status === 'active' ? '#fff' : '#f8f9fa'
            }}>
              <h3 style={{ marginTop: '0', color: festival.status === 'active' ? '#333' : '#666' }}>
                {festival.name}
                {festival.status === 'active' && ' ✅'}
                {festival.status === 'coming-soon' && ' 🚧'}
                {festival.status === 'maintenance' && ' 🔧'}
              </h3>
              <p style={{ color: '#666', marginBottom: '1rem' }}>{festival.description}</p>
              <div>
                {festival.status === 'active' ? (
                  <a 
                    href={`/festivals/${festival.slug}`} 
                    style={{ 
                      color: '#007bff', 
                      textDecoration: 'none',
                      fontWeight: 'bold'
                    }}
                  >
                    Enter Festival →
                  </a>
                ) : (
                  <span style={{ color: '#999' }}>
                    {festival.status === 'coming-soon' ? 'Coming Soon' : 'Under Maintenance'}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: '2rem' }}>
          <a href="/" style={{ color: '#007bff' }}>← Back to Home</a>
        </div>
      </div>
    );
  }
  
  return null;
};

export default FestivalRouter;
