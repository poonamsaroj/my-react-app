import React from 'react';
import type { SectionName, StylesType } from '../types/types';

interface NavLinkProps {
  section: SectionName;
  activeSection: SectionName;
  onClick: () => void;
  styles: StylesType;
}

export const NavLink: React.FC<NavLinkProps> = ({ 
  section, 
  activeSection, 
  onClick, 
  styles 
}) => {
  const isActive = activeSection === section;
  
  return (
    <div
      onClick={onClick}
      style={{
        ...styles.navLink,
        color: isActive ? '#00ff88' : '#fff',
        borderColor: isActive ? '#00ff88' : 'transparent',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = 'rgba(0, 255, 136, 0.1)';
        e.currentTarget.style.borderColor = '#00ff88';
      }}
      onMouseLeave={(e) => {
        if (!isActive) {
          e.currentTarget.style.background = 'transparent';
          e.currentTarget.style.borderColor = 'transparent';
        }
      }}
    >
      {section.charAt(0).toUpperCase() + section.slice(1)}
    </div>
  );
};
