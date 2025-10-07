import React from 'react';
import type { Project, StylesType } from '../types/types';
import { ProjectCard } from './ProjectCard';

interface ProjectsSectionProps {
  projects: Project[];
  styles: StylesType;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ projects, styles }) => (
  <section id="projects" style={styles.section}>
    <h2 style={styles.sectionTitle}>Featured Projects</h2>
    <div style={styles.projectsGrid}>
      {projects.map((project) => (
        <ProjectCard key={project.title} project={project} styles={styles} />
      ))}
    </div>
  </section>
);