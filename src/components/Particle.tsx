import React from 'react';
import type { Particle as ParticleType, StylesType } from '../types/types';

interface ParticleProps {
  particle: ParticleType;
  styles: StylesType;
}

export const Particle: React.FC<ParticleProps> = ({ particle, styles }) => (
  <div
    style={{
      ...styles.particle,
      width: `${particle.size}px`,
      height: `${particle.size}px`,
      left: `${particle.x}%`,
      top: `${particle.y}%`,
      animation: `float ${particle.speed}s ease-in-out infinite ${particle.delay}s`,
    }}
  />
);
