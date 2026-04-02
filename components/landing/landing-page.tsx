"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/landing/header";
import { Hero } from "@/components/landing/hero";
import { LeadCaptureModal } from "@/components/landing/lead-capture-modal";

export function LandingPage() {
  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState("Новокузнецк");

  useEffect(() => {
    document.body.dataset.modalOpen = isLeadModalOpen ? "true" : "false";

    return () => {
      delete document.body.dataset.modalOpen;
    };
  }, [isLeadModalOpen]);

  return (
    <main className="page-shell">
      <Header
        city={selectedCity}
        onCityChange={setSelectedCity}
        onOpenLeadModal={() => setIsLeadModalOpen(true)}
      />
      <Hero onOpenLeadModal={() => setIsLeadModalOpen(true)} />
      <LeadCaptureModal
        open={isLeadModalOpen}
        onClose={() => setIsLeadModalOpen(false)}
      />
    </main>
  );
}
