import React from 'react';
import { Send } from 'lucide-react';
import type { SocialLink, StylesType } from '../types/types';

interface ContactSectionProps {
  socialLinks: SocialLink[];
  styles: StylesType;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  socialLinks,
  styles,
}) => (
  <section id="contact" style={styles.section}>
    <h2 style={styles.sectionTitle}>Get In Touch</h2>
    <div style={styles.contactForm}>
      <input
        type="text"
        placeholder="Your Name"
        style={styles.input}
        onFocus={(e) => {
          e.currentTarget.style.borderColor = '#00ff88';
          e.currentTarget.style.boxShadow = '0 0 15px rgba(0, 255, 136, 0.3)';
        }}
        onBlur={(e) => {
          e.currentTarget.style.borderColor = 'rgba(0, 255, 136, 0.2)';
          e.currentTarget.style.boxShadow = 'none';
        }}
      />
      <input
        type="email"
        placeholder="Your Email"
        style={styles.input}
        onFocus={(e) => {
          e.currentTarget.style.borderColor = '#00ff88';
          e.currentTarget.style.boxShadow = '0 0 15px rgba(0, 255, 136, 0.3)';
        }}
        onBlur={(e) => {
          e.currentTarget.style.borderColor = 'rgba(0, 255, 136, 0.2)';
          e.currentTarget.style.boxShadow = 'none';
        }}
      />
      <textarea
        placeholder="Your Message"
        style={styles.textarea}
        onFocus={(e) => {
          e.currentTarget.style.borderColor = '#00ff88';
          e.currentTarget.style.boxShadow = '0 0 15px rgba(0, 255, 136, 0.3)';
        }}
        onBlur={(e) => {
          e.currentTarget.style.borderColor = 'rgba(0, 255, 136, 0.2)';
          e.currentTarget.style.boxShadow = 'none';
        }}
      />
      <button
        style={{
          ...styles.glowButton,
          width: '100%',
          justifyContent: 'center',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.02)';
          e.currentTarget.style.boxShadow = '0 0 40px rgba(0, 255, 136, 0.7)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.boxShadow = '0 0 30px rgba(0, 255, 136, 0.5)';
        }}
      >
        <Send size={20} /> Send Message
      </button>
    </div>

    <div style={styles.socialLinks}>
      {socialLinks.map((social, index) => (
        <a
          key={index}
          href={social.link}
          target="_blank"
          rel="noopener noreferrer"
          style={styles.socialIcon}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#00ff88';
            e.currentTarget.style.transform = 'scale(1.1) rotate(5deg)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(0, 255, 136, 0.1)';
            e.currentTarget.style.transform = 'scale(1) rotate(0deg)';
          }}
        >
          <social.icon size={24} color="#00ff88" />
        </a>
      ))}
    </div>
  </section>
);