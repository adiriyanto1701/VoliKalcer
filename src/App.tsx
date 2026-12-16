/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MessageCircle } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { ActivitiesSection } from './components/ActivitiesSection';
import { Footer } from './components/Footer';
import { GallerySocialSection } from './components/GallerySocialSection';
import { HeroSection } from './components/HeroSection';
import { HowToJoinSection } from './components/HowToJoinSection';
import { Navbar } from './components/Navbar';
import { PartnershipSection } from './components/PartnershipSection';
import { ReviewSection } from './components/ReviewSection';
import { ACTIVITIES, WHATSAPP_ADMIN_URL } from './data/volikalcerData';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FB] text-[#00193d]">
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <HowToJoinSection />
        <ActivitiesSection activities={ACTIVITIES} />
        <GallerySocialSection />
        <PartnershipSection />
        <ReviewSection />
      </main>

      <Footer />

      {/* Floating WhatsApp Button (Bottom Right) */}
      <a
        href={WHATSAPP_ADMIN_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Hubungi VoliKalcer via WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 h-12 px-4 rounded-xl bg-[#00193d] text-white border border-[#ffc11e]/70 shadow-lg hover:bg-[#0a2852] transition-colors duration-150 whitespace-nowrap"
      >
        <MessageCircle className="w-5 h-5 text-[#ffc11e] shrink-0" />
        <span className="text-sm font-bold">WhatsApp</span>
      </a>
    </div>
  );
}
