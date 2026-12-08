import React from 'react';
import Navbar from '../components/layout/Navbar';
import Hero from '../components/home/Hero';
import PressRecognition from '../components/home/PressRecognition';
import OurImpact from '../components/home/OurImpact';
import ClientPerspectives from '../components/home/ClientPerspectives';
import LegalExpertise from '../components/home/LegalExpertise';
import Consultation from '../components/home/Consultation';
import Footer from '../components/layout/Footer';
import MobileConsultBar from '../components/layout/MobileConsultBar';

export default function Home() {
  return (
    <div className="vlegal-page">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" className="vlegal-main">
        <Hero />
        <PressRecognition />
        <OurImpact />
        <ClientPerspectives />
        <LegalExpertise />
        <Consultation />
      </main>
      <MobileConsultBar />
      <Footer />
    </div>
  );
}
