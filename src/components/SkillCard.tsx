import React from 'react';
import type { Skill, StylesType } from '../types/types';

interface SkillCardProps {
  skill: Skill;
  index: number;
  styles: StylesType;
}

export const SkillCard: React.FC<SkillCardProps> = ({ skill, index, styles }) => (
  <div
    style={styles.skillCard}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateY(-5px)';
      e.currentTarget.style.borderColor = '#00ff88';
      e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 255, 136, 0.3)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.borderColor = 'rgba(0, 255, 136, 0.2)';
      e.currentTarget.style.boxShadow = 'none';
    }}
  >
    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
      <span style={{ fontSize: '1.1rem', fontWeight: '600' }}>{skill.name}</span>
      <span style={{ color: '#00ff88' }}>{skill.level}%</span>
    </div>
    <div style={styles.skillBar}>
      <div
        style={{
          ...styles.skillProgress,
          width: `${skill.level}%`,
          animationDelay: `${index * 0.1}s`,
        }}
      />
    </div>
  </div>
);
