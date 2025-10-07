import type { CSSProperties } from 'react';

export interface Skill {
  name: string;
  level: number;
}

export interface Project {
  title: string;
  description: string;
  tech: string[];
  link: string;
  color: string;
}

export interface SocialLink {
  icon: React.ComponentType<{ size: number; color: string }>
  link: string;
}

export interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  speed: number;
  delay: number;
}

export interface CursorPosition {
  x: number;
  y: number;
}

export interface StylesType {
  container: CSSProperties;
  customCursor: CSSProperties;
  particle: CSSProperties;
  nav: CSSProperties;
  logo: CSSProperties;
  navLinks: CSSProperties;
  navLink: CSSProperties;
  musicButton: CSSProperties;
  hero: CSSProperties;
  heroTitle: CSSProperties;
  heroSubtitle: CSSProperties;
  glowButton: CSSProperties;
  section: CSSProperties;
  sectionTitle: CSSProperties;
  aboutGrid: CSSProperties;
  skillCard: CSSProperties;
  skillBar: CSSProperties;
  skillProgress: CSSProperties;
  projectsGrid: CSSProperties;
  projectCard: CSSProperties;
  techTags: CSSProperties;
  tag: CSSProperties;
  contactForm: CSSProperties;
  input: CSSProperties;
  textarea: CSSProperties;
  socialLinks: CSSProperties;
  socialIcon: CSSProperties;
}

export type SectionName = 'home' | 'about' | 'projects' | 'contact';