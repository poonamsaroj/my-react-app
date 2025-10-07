import React from 'react';
import type { Skill, StylesType } from '../types/types';
import { SkillCard } from './SkillCard';

interface AboutSectionProps {
  skills: Skill[];
  styles: StylesType;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ skills, styles }) => (
  <section id="about" style={styles.section}>
    <h2 style={styles.sectionTitle}>About Me</h2>
    <p style={{ 
      fontSize: '1.2rem', 
      textAlign: 'center', 
      color: '#aaa', 
      maxWidth: '800px', 
      margin: '0 auto 3rem' 
    }}>
      I'm a passionate developer who loves creating beautiful, functional, and user-friendly applications. 
      With expertise in modern web technologies, I bring ideas to life through clean code and creative design.
    </p>
    <div style={styles.aboutGrid}>
      {skills.map((skill, index) => (
        <SkillCard key={skill.name} skill={skill} index={index} styles={styles} />
      ))}
    </div>
  </section>
);

