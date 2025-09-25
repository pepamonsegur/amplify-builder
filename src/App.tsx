import React from 'react';
import BuilderPage from './components/BuilderPage';

function App() {
  return (
    <div className="App">
      <BuilderPage 
        model="page" 
        url={window.location.pathname}
        data={{
          // You can pass custom data here
          timestamp: new Date().toISOString()
        }}
      />
    </div>
  );
}

export default App;
