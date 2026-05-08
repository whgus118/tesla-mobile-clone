import React from 'react';
import Header from './components/Header';
import ModelSection from './components/ModelSection';
import ExperienceSection from './components/ExperienceSection';
import VideoSection from './components/VideoSection';
import ChargingSection from './components/ChargingSection';
import EnergySection from './components/EnergySection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="nanum-gothic-regular">
      <Header />
      <main>
        <ModelSection />
        <ExperienceSection />
        <VideoSection />
        <ChargingSection />
        <EnergySection />
      </main>
      <Footer />
    </div>
  );
}
