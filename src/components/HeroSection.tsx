import React from 'react';
import { ArrowDown } from 'lucide-react';
import type { SectionName, StylesType } from '../types/types';

interface HeroSectionProps {
  onViewWork: () => void;
  styles: StylesType;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onViewWork, styles }) => (
  <section id="home" style={styles.hero}>
    <h1 style={styles.heroTitle}>Poonam Saroj</h1>
    <p style={styles.heroSubtitle}>
      Full Stack Developer • Creative Coder • Problem Solver
    </p>
    <button
      style={styles.glowButton}
      onClick={onViewWork}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'scale(1.05)';
        e.currentTarget.style.boxShadow = '0 0 50px rgba(0, 255, 136, 0.8)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'scale(1)';
        e.currentTarget.style.boxShadow = '0 0 30px rgba(0, 255, 136, 0.5)';
      }}
    >
      View My Work <ArrowDown size={20} />
    </button>
  </section>
);