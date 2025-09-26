import React from 'react';
import BuilderPage from './components/BuilderPage';
import FestivalRouter from './components/FestivalRouter';

function App() {
  const pathname = window.location.pathname;
  const pathParts = pathname.split('/').filter(Boolean);
  
  // Check if this is a festival route
  const isFestivalRoute = pathParts[0] === 'festivals';

  return (
    <div className="App">
      {isFestivalRoute ? (
        <FestivalRouter />
      ) : (
        <BuilderPage 
          model="page" 
          url={pathname}
          data={{
            // You can pass custom data here
            timestamp: new Date().toISOString(),
            festival: 'main'
          }}
        />
      )}
    </div>
  );
}

export default App;
