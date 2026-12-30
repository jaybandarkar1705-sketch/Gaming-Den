import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AtmosphericCanvas } from './components/AtmosphericCanvas';
import { IntroCurtain } from './components/IntroCurtain';
import { Navbar } from './components/Navbar';
import { PerspectiveTunnelHero } from './components/PerspectiveTunnelHero';
import { EditorialManifesto } from './components/EditorialManifesto';
import { DigitalArena } from './components/DigitalArena';
import { CueAndTableHall } from './components/CueAndTableHall';
import { SocialFloor } from './components/SocialFloor';
import { FloorDirectory } from './components/FloorDirectory';
import { ReserveAndVisit } from './components/ReserveAndVisit';
import { Footer } from './components/Footer';
import { GAMING_ZONES } from './data/venue';

export function App() {
  const [selectedZoneId, setSelectedZoneId] = useState<string>(GAMING_ZONES[0].id);

  const scrollToReserve = (zoneId?: string) => {
    if (zoneId) {
      setSelectedZoneId(zoneId);
    }
    const target = document.getElementById('reserve');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#171329] text-[#F5F2FF]">
        <AtmosphericCanvas />
        <IntroCurtain />
        <Navbar onReserveClick={scrollToReserve} />
        <main className="relative z-10">
          <PerspectiveTunnelHero onReserveClick={() => scrollToReserve()} />
          <EditorialManifesto />
          <DigitalArena onReserveZone={scrollToReserve} />
          <CueAndTableHall onReserveZone={scrollToReserve} />
          <SocialFloor onReserveClick={scrollToReserve} />
          <FloorDirectory onReserveZone={scrollToReserve} />
          <ReserveAndVisit
            selectedZoneId={selectedZoneId}
            onZoneChange={setSelectedZoneId}
          />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
