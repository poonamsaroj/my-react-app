import React, { useState } from 'react';
import { Particle } from './components/Particle';
import { Navigation } from './components/Navigation';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ContactSection } from './components/ContactSection';
import { useScrollTracking } from './hooks/useScrollTracking';
import { useCursorTracking } from './hooks/useCursorTracking';
import { useMusicPlayer } from './hooks/useMusicPlayer';
import { getStyles } from './styles/portfolioStyles';
import { generateParticles } from './utils/particleUtils';
import { skillsData, projectsData, socialLinksData } from './data/portfolioData';
import type { SectionName } from './types/types';
import './styles/animations.css'

const App: React.FC = () => {
  const [particles] = useState(generateParticles());
  const activeSection = useScrollTracking();
  const cursorPos = useCursorTracking();
  const { musicPlaying, toggleMusic, audioRef } = useMusicPlayer();

  const styles = getStyles(cursorPos);

  const scrollToSection = (sectionId: SectionName): void => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div style={styles.container}>
      {/* Custom Cursor */}
      <div style={styles.customCursor} />

      {/* Particles */}
      {particles.map((particle) => (
        <Particle key={particle.id} particle={particle} styles={styles} />
      ))}

      {/* Audio */}
      <audio ref={audioRef} loop>
        <source
          src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
          type="audio/mpeg"
        />
      </audio>

      {/* Navigation */}
      <Navigation
        activeSection={activeSection}
        musicPlaying={musicPlaying}
        onSectionClick={scrollToSection}
        onMusicToggle={toggleMusic}
        styles={styles}
      />

      {/* Hero Section */}
      <HeroSection
        onViewWork={() => scrollToSection('projects')}
        styles={styles}
      />

      {/* About Section */}
      <AboutSection skills={skillsData} styles={styles} />

      {/* Projects Section */}
      <ProjectsSection projects={projectsData} styles={styles} />

      {/* Contact Section */}
      <ContactSection socialLinks={socialLinksData} styles={styles} />

      {/* Global Styles */}
      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          25% {
            transform: translateY(-20px) translateX(10px);
          }
          50% {
            transform: translateY(-40px) translateX(-10px);
          }
          75% {
            transform: translateY(-20px) translateX(5px);
          }
        }

        @keyframes glow {
          0%, 100% {
            filter: brightness(1);
          }
          50% {
            filter: brightness(1.2);
          }
        }

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          cursor: none;
        }

        ::placeholder {
          color: rgba(255, 255, 255, 0.4);
        }

        ::-webkit-scrollbar {
          width: 10px;
        }

        ::-webkit-scrollbar-track {
          background: #0a0a0a;
        }

        ::-webkit-scrollbar-thumb {
          background: linear-gradient(135deg, #00ff88 0%, #00d4ff 100%);
          border-radius: 10px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: #00ff88;
        }
      `}</style>
    </div>
  );
};

export default App;