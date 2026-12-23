import { useEffect, useState } from 'react';
import { weddingData } from './data/weddingData';
import { useAudioExperience } from './hooks/useAudioExperience';
import { EnvelopeOpening } from './components/EnvelopeOpening';
import { NavigationBar } from './components/NavigationBar';
import { AudioController } from './components/AudioController';
import { HeroSection } from './components/HeroSection';
import { CountdownSection } from './components/CountdownSection';
import { OurStorySection } from './components/OurStorySection';
import { EventDetailsSection } from './components/EventDetailsSection';
import { GallerySection } from './components/GallerySection';
import { RsvpSection } from './components/RsvpSection';
import { ClosingSection } from './components/ClosingSection';

export default function App() {
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const audio = useAudioExperience(weddingData.audio);

  // Lock page scrolling until the cinematic envelope has finished revealing
  useEffect(() => {
    if (!envelopeOpen) {
      document.body.classList.add('locked');
    } else {
      document.body.classList.remove('locked');
    }
    return () => {
      document.body.classList.remove('locked');
    };
  }, [envelopeOpen]);

  return (
    <>
      <div className="film-grain" aria-hidden="true" />

      {!envelopeOpen && (
        <EnvelopeOpening
          weddingData={weddingData}
          audio={audio}
          onRevealComplete={() => setEnvelopeOpen(true)}
        />
      )}

      <div
        aria-hidden={!envelopeOpen}
        style={{
          pointerEvents: envelopeOpen ? 'auto' : 'none',
        }}
      >
        <NavigationBar couple={weddingData.couple} />

        <main>
          <HeroSection weddingData={weddingData} isRevealed={envelopeOpen} />
          <CountdownSection weddingData={weddingData} />
          <OurStorySection weddingData={weddingData} />
          <EventDetailsSection weddingData={weddingData} />
          <GallerySection weddingData={weddingData} />
          <RsvpSection weddingData={weddingData} />
        </main>

        <ClosingSection weddingData={weddingData} />
      </div>

      {/* Persistent music & sound dock */}
      <AudioController audio={audio} musicTitle={weddingData.audio.musicTitle} />
    </>
  );
}
