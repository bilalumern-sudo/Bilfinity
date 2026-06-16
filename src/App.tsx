/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import WhyChoose from "./components/WhyChoose";
import Process from "./components/Process";
import Portfolio from "./components/Portfolio";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ConsultationModal from "./components/ConsultationModal";
import WhatsAppButton from "./components/WhatsAppButton";

export default function App() {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);

  const handleOpenConsultation = () => {
    setIsConsultationOpen(true);
  };

  const handleOpenConsultationWithService = (serviceTitle: string) => {
    // Simply trigger modal display. Under premium designs, the modal opens instantly
    setIsConsultationOpen(true);
  };

  return (
    <div className="bg-zinc-950 min-h-screen text-zinc-100 selection:bg-purple-600/30 selection:text-purple-200">
      {/* Premium background patterns */}
      <div className="fixed inset-0 bg-zinc-950 pointer-events-none -z-20" />
      
      {/* Floating Header */}
      <Navbar onOpenConsultation={handleOpenConsultation} />

      {/* Main Core Landing Modules */}
      <main>
        {/* Module 1: Ambient Hero Showcase */}
        <Hero onOpenConsultation={handleOpenConsultation} />

        {/* Module 2: Corporate Highlight Section */}
        <About />

        {/* Module 3: Digital solutions tabbed selection */}
        <Services onOpenConsultationWithService={handleOpenConsultationWithService} />

        {/* Module 4: Staggered value features */}
        <WhyChoose />

        {/* Module 5: 4-Step conversion timeline */}
        <Process />

        {/* Module 6: Filterable innovations showcase */}
        <Portfolio />

        {/* Module 7: Core rating reviews */}
        <Testimonials />

        {/* Module 8: Main business contact portal */}
        <Contact />
      </main>

      {/* Corporate foot-node links */}
      <Footer />

      {/* Booking popup overlay */}
      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
      />

      {/* WhatsApp Chat Floating Trigger */}
      <WhatsAppButton />
    </div>
  );
}

