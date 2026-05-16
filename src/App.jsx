import React, { useState } from 'react';
import BootScreen from './components/BootScreen';
import Desktop from './components/Desktop';

function App() {
  const [isBooted, setIsBooted] = useState(false);

  return (
    <>
      {!isBooted ? (
        <BootScreen onComplete={() => setIsBooted(true)} />
      ) : (
        <Desktop />
      )}
    </>
  );
}

export default App;
