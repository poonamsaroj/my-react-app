import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import type { SectionName, StylesType } from '../types/types';
import { NavLink } from './NavLink';

interface NavigationProps {
  activeSection: SectionName;
  musicPlaying: boolean;
  onSectionClick: (section: SectionName) => void;
  onMusicToggle: () => void;
  styles: StylesType;
}

export const Navigation: React.FC<NavigationProps> = ({
  activeSection,
  musicPlaying,
  onSectionClick,
  onMusicToggle,
  styles,
}) => {
  const sections: SectionName[] = ['home', 'about', 'projects', 'contact'];

  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>Poonam Saroj</div>
      <div style={styles.navLinks}>
        {sections.map((section) => (
          <NavLink
            key={section}
            section={section}
            activeSection={activeSection}
            onClick={() => onSectionClick(section)}
            styles={styles}
          />
        ))}
        <button
          onClick={onMusicToggle}
          style={styles.musicButton}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(0, 255, 136, 0.3)';
            e.currentTarget.style.transform = 'scale(1.1)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(0, 255, 136, 0.1)';
            e.currentTarget.style.transform = 'scale(1)';
          }}
        >
          {musicPlaying ? (
            <VolumeX size={20} color="#00ff88" />
          ) : (
            <Volume2 size={20} color="#00ff88" />
          )}
        </button>
      </div>
    </nav>
  );
};

