import { DashboardLayout } from './components/DashboardLayout';
import { FFXPANLTitle } from './components/FFXPANLTitle';
import { DashboardControls } from './components/DashboardControls';
import { VisualEffects } from './components/VisualEffects';

function App() {
  return (
    <div 
      className="min-h-screen w-full relative overflow-hidden"
      style={{
        backgroundImage: 'url(/assets/generated/battle-background.dim_1920x1080.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="absolute inset-0 bg-black/60 z-0" />
      <VisualEffects />
      <DashboardLayout>
        <FFXPANLTitle />
        <DashboardControls />
      </DashboardLayout>
    </div>
  );
}

export default App;
