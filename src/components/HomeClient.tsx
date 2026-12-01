"use client";

import { useRef, useCallback } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { About } from "@/components/About";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { RepairProcess } from "@/components/RepairProcess";
import { Testimonials } from "@/components/Testimonials";
import {
  AppointmentForm,
  type AppointmentFormHandle,
} from "@/components/AppointmentForm";
import { Faq } from "@/components/Faq";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export function HomeClient() {
  const appointmentFormRef = useRef<AppointmentFormHandle | null>(null);

  const handleBookService = useCallback((serviceTitle: string) => {
    appointmentFormRef.current?.selectService(serviceTitle);
    const section = document.getElementById("appointment");
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <Services onBookService={handleBookService} />
        <About />
        <WhyChooseUs />
        <RepairProcess />
        <Testimonials />
        <AppointmentForm ref={appointmentFormRef} />
        <Faq />
        <Contact />
      </main>
      <Footer onSelectService={handleBookService} />
      <WhatsAppButton />
    </div>
  );
}
