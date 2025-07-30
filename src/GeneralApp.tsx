// ---------------------------------------------
// GeneralApp.tsx
// Generic landing page with links to each festival.
// ---------------------------------------------

export default function GeneralApp() {
  const linkStyle = {
    padding: '1rem 2rem',
    backgroundColor: '#222',
    color: '#fff',
    borderRadius: '6px',
    textDecoration: 'none',
    fontWeight: 'bold'
  };

  return (
    <div style={{ padding: '4rem', textAlign: 'center', fontFamily: 'sans-serif' }}>
      <h1>Welcome to Amplify Festival Landings</h1>
      <p>Select a festival to view its landing page</p>
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2rem' }}>
        <a href="/template" style={linkStyle}>Template</a>
      </div>
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2rem' }}>
        <a href="/hospitality" style={linkStyle}>Hospitality</a>
      </div>
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2rem' }}>
        <a href="/boomtown" style={linkStyle}>Boomtown</a>
      </div>
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2rem' }}>
        <a href="/hospitalityweekender" style={linkStyle}>Hospitality Weekender</a>
      </div>  
    </div>
  );
} 