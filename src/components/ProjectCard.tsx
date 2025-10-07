import React from 'react';
import { ExternalLink } from 'lucide-react';
import type { Project, StylesType } from '../types/types';

interface ProjectCardProps {
  project: Project;
  styles: StylesType;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, styles }) => (
  <div
    style={styles.projectCard}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateY(-10px) scale(1.02)';
      e.currentTarget.style.borderColor = '#00ff88';
      e.currentTarget.style.boxShadow = '0 20px 40px rgba(0, 255, 136, 0.3)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'translateY(0) scale(1)';
      e.currentTarget.style.borderColor = 'rgba(0, 255, 136, 0.2)';
      e.currentTarget.style.boxShadow = 'none';
    }}
  >
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '4px',
        background: `linear-gradient(90deg, ${project.color})`,
      }}
    />
    <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#fff' }}>
      {project.title}
    </h3>
    <p style={{ color: '#aaa', marginBottom: '1rem' }}>
      {project.description}
    </p>
    <div style={styles.techTags}>
      {project.tech.map((tech) => (
        <span key={tech} style={styles.tag}>{tech}</span>
      ))}
    </div>
    <div style={{ marginTop: '1.5rem' }}>
      <button
        style={{
          ...styles.glowButton,
          padding: '0.6rem 1.2rem',
          fontSize: '0.9rem',
          boxShadow: 'none',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.boxShadow = '0 0 20px rgba(0, 255, 136, 0.5)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.boxShadow = 'none';
        }}
      >
        <ExternalLink size={16} /> View Project
      </button>
    </div>
  </div>
);
