import 'leaflet/dist/leaflet.css';
import './design-system/tokens.css';
import './styles/global.css';

export default function GeneralApp() {
  return (
    <div style={{ padding: '4rem', textAlign: 'center', fontFamily: 'sans-serif' }}>
      <h1>Welcome to Amplify Festival Landings</h1>
      <p>Select a festival to view its landing page</p>
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2rem' }}>
        <a href="/trnsmt/en" style={linkStyle}>TRNSMT (EN)</a>
        <a href="/trnsmt/es" style={linkStyle}>TRNSMT (ES)</a>
      </div>
    </div>
  );
}

const linkStyle = {
  padding: '1rem 2rem',
  backgroundColor: '#222',
  color: '#fff',
  borderRadius: '6px',
  textDecoration: 'none',
  fontWeight: 'bold'
};
