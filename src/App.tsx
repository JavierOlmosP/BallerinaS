import React from 'react';
import { MobileLoginView } from './components/MobileLoginView';
import { MobileViews } from './components/MobileViews';
import { ToastShelf } from './components/ToastShelf';
import { AppProvider, useApp } from './state/AppContext';

const MobileAppShell: React.FC = () => {
  const { activePersona, highContrast } = useApp();

  return (
    <div className={highContrast ? 'high-contrast' : ''}>
      {activePersona === 'login' ? <MobileLoginView /> : <MobileViews />}
      <ToastShelf />
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <MobileAppShell />
    </AppProvider>
  );
}

export default App;
