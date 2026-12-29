import { useState } from 'react';
import Hero from '../components/Hero';
import FeaturedProperties from '../components/FeaturedProperties';
import About from '../components/About';
import VirtualTours, { TourOverlay } from '../components/VirtualTours';
import WhyInvest, { VideoModal } from '../components/WhyInvest';
import ContactSection from '../components/ContactSection';

export default function Home() {
  const [tourIndex, setTourIndex] = useState(0);
  const [tourOpen, setTourOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <>
      <Hero />
      <FeaturedProperties />
      <VirtualTours
        activeIndex={tourIndex}
        onIndexChange={setTourIndex}
        onOpenTour={() => setTourOpen(true)}
      />
      <WhyInvest onWatchVideo={() => setVideoOpen(true)} />
      <About onStartTour={() => setTourOpen(true)} />
      <ContactSection />

      {tourOpen ? (
        <TourOverlay
          index={tourIndex}
          onChange={setTourIndex}
          onClose={() => setTourOpen(false)}
        />
      ) : null}
      <VideoModal open={videoOpen} onClose={() => setVideoOpen(false)} />
    </>
  );
}
