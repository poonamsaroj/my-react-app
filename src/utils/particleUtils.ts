import type { Particle } from '../types/types';

export const generateParticles = (count: number = 50): Particle[] => {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 4 + 1,
    speed: Math.random() * 2 + 1,
    delay: Math.random() * 5,
  }));
};