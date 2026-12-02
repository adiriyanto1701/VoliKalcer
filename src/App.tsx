/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AboutSection } from './components/AboutSection';
import { ActivitiesSection } from './components/ActivitiesSection';
import { Footer } from './components/Footer';
import { GallerySocialSection } from './components/GallerySocialSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PartnershipSection } from './components/PartnershipSection';
import { ACTIVITIES } from './data/volikalcerData';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FB] text-[#00193d]">
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ActivitiesSection activities={ACTIVITIES} />
        <GallerySocialSection />
        <PartnershipSection />
      </main>

      <Footer />
    </div>
  );
}
