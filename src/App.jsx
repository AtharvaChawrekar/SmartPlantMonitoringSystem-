import { useState } from 'react';
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('landing'); // 'landing', 'demo', 'live'

  const handleModeSelect = (mode) => {
    setCurrentView(mode);
  };

  const handleBack = () => {
    setCurrentView('landing');
  };

  return (
    <>
      {currentView === 'landing' && (
        <LandingPage onModeSelect={handleModeSelect} />
      )}
      {(currentView === 'demo' || currentView === 'live') && (
        <Dashboard mode={currentView} onBack={handleBack} />
      )}
    </>
  );
}

export default App;
