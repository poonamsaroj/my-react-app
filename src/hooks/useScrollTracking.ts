import { useState, useEffect } from 'react';
import type { SectionName } from '../types/types';

export const useScrollTracking = (): SectionName => {
  const [activeSection, setActiveSection] = useState<SectionName>('home');

  useEffect(() => {
    const handleScroll = (): void => {
      const sections: SectionName[] = ['home', 'about', 'projects', 'contact'];
      const scrollPos = window.scrollY + window.innerHeight / 2;
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPos >= offsetTop && scrollPos < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return activeSection;
};
