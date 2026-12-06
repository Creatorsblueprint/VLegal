import React from 'react';
import Navbar from '../components/layout/Navbar';
import Hero from '../components/home/Hero';
import PressRecognition from '../components/home/PressRecognition';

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
      </main>
    </div>
  );
}
