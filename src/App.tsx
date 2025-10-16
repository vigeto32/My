import { useState } from 'react';
import LoadingScreen from './components/LoadingScreen';
import WelcomeIntro from './components/WelcomeIntro';
import Portfolio from './components/Portfolio';

function App() {
  const [stage, setStage] = useState<'loading' | 'intro' | 'portfolio'>('loading');

  return (
    <>
      {stage === 'loading' && (
        <LoadingScreen onComplete={() => setStage('intro')} />
      )}
      {stage === 'intro' && (
        <WelcomeIntro onComplete={() => setStage('portfolio')} />
      )}
      {stage === 'portfolio' && <Portfolio />}
    </>
  );
}

export default App;
