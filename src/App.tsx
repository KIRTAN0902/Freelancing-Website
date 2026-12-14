import { MotionConfig } from 'framer-motion';
import { CapabilityMarquee } from './components/CapabilityMarquee';
import { ContactFooter } from './components/ContactFooter';
import { DiagnosticsBento } from './components/DiagnosticsBento';
import { Hero } from './components/Hero';
import { SafeAccessPipeline } from './components/SafeAccessPipeline';
import { ShippedSystems } from './components/ShippedSystems';
import { TopBar } from './components/TopBar';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#070709] text-[#F4F4F5]">
        <div aria-hidden="true" className="film-grain" />
        <TopBar />
        <main>
          <Hero />
          <CapabilityMarquee />
          <DiagnosticsBento />
          <ShippedSystems />
          <SafeAccessPipeline />
        </main>
        <ContactFooter />
      </div>
    </MotionConfig>
  );
}

export default App;
