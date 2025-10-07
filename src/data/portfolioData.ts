import { Github, Linkedin, Mail } from 'lucide-react';
import type { Skill, Project, SocialLink } from '../types/types';

export const skillsData: Skill[] = [
  { name: 'React', level: 90 },
  { name: 'Material UI', level: 90 },
  { name: 'Angular', level: 85 },
  { name: 'JavaScript', level: 85 },
  { name: 'Node.js', level: 85 },
  { name: 'TypeScript', level: 80 },
  { name: 'PostgreSQL', level: 75 },
  { name: 'MongoDB', level: 75 },
  { name: 'CSS/Tailwind', level: 90 },
  { name: 'Python', level: 70 },
];

export const projectsData: Project[] = [
  {
    title: 'Weather Dashboard',
    description: 'Real-time weather app with beautiful UI and 5-day forecasts',
    tech: ['React', 'OpenWeather API', 'Tailwind'],
    link: '#',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'E-Commerce Platform',
    description: 'Full-stack shopping experience with cart and checkout',
    tech: ['React', 'Node.js', 'MongoDB'],
    link: '#',
    color: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Task Management',
    description: 'Collaborative project management with real-time updates',
    tech: ['React', 'Firebase', 'Material-UI'],
    link: '#',
    color: 'from-green-500 to-emerald-500',
  },
  {
    title: 'Portfolio Website',
    description: 'This epic portfolio with music and animations',
    tech: ['React', 'TypeScript', 'CSS3'],
    link: '#',
    color: 'from-orange-500 to-red-500',
  },
];

export const socialLinksData: SocialLink[] = [
  { icon: Github, link: 'https://github.com/poonamsaroj' },
  { icon: Linkedin, link: 'https://linkedin.com' },
  { icon: Mail, link: 'mailto:poonam@example.com' },
];
