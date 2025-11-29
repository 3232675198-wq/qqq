
import React from 'react';
import { motion } from 'framer-motion';
import { ThemeType } from '../types';

interface CharacterProps {
  theme: ThemeType;
  action: 'peek' | 'dance' | 'sleep' | 'cheer';
}

export const ChiikawaCharacter: React.FC<CharacterProps> = ({ theme, action }) => {
  // SVG Paths for simplified cute characters
  
  // Pink/White Bear (Chiikawa-ish)
  const ChiikawaSVG = (
    <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
      {/* Ears */}
      <circle cx="25" cy="25" r="10" fill="white" stroke="#333" strokeWidth="3" />
      <circle cx="75" cy="25" r="10" fill="white" stroke="#333" strokeWidth="3" />
      {/* Body */}
      <path d="M 20 30 Q 50 10 80 30 L 80 80 Q 50 100 20 80 Z" fill="white" stroke="#333" strokeWidth="3" />
      {/* Face */}
      <circle cx="35" cy="45" r="2" fill="#333" />
      <circle cx="65" cy="45" r="2" fill="#333" />
      <path d="M 45 50 Q 50 55 55 50" fill="none" stroke="#333" strokeWidth="2" />
      {/* Cheeks */}
      <circle cx="30" cy="55" r="5" fill="#fbcfe8" opacity="0.6" />
      <circle cx="70" cy="55" r="5" fill="#fbcfe8" opacity="0.6" />
    </svg>
  );

  // Blue Cat (Hachiware-ish)
  const HachiwareSVG = (
    <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
      {/* Ears with Blue Tips */}
      <path d="M 20 30 L 15 10 L 40 25 Z" fill="#3b82f6" stroke="#333" strokeWidth="3" />
      <path d="M 80 30 L 85 10 L 60 25 Z" fill="#3b82f6" stroke="#333" strokeWidth="3" />
      {/* Head marking */}
      <path d="M 20 30 Q 50 10 80 30 L 80 80 Q 50 100 20 80 Z" fill="white" stroke="#333" strokeWidth="3" />
      <path d="M 20 30 Q 50 15 80 30 L 80 40 Q 50 25 20 40 Z" fill="#93c5fd" />
      {/* Face */}
      <circle cx="35" cy="50" r="2" fill="#333" />
      <circle cx="65" cy="50" r="2" fill="#333" />
      <path d="M 45 55 L 50 60 L 55 55" fill="none" stroke="#333" strokeWidth="2" />
    </svg>
  );

  // Yellow Rabbit (Usagi-ish)
  const UsagiSVG = (
    <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
      {/* Long Ears */}
      <path d="M 30 30 L 25 -10 Q 35 -15 45 30 Z" fill="#fef08a" stroke="#333" strokeWidth="3" />
      <path d="M 70 30 L 75 -10 Q 65 -15 55 30 Z" fill="#fef08a" stroke="#333" strokeWidth="3" />
      {/* Body */}
      <path d="M 20 30 Q 50 10 80 30 L 80 80 Q 50 100 20 80 Z" fill="#fef08a" stroke="#333" strokeWidth="3" />
      {/* Face */}
      <circle cx="35" cy="45" r="2" fill="#333" />
      <circle cx="65" cy="45" r="2" fill="#333" />
      <path d="M 45 55 Q 50 45 55 55" fill="none" stroke="#333" strokeWidth="2" />
      {/* Weird yell mouth often seen */}
      {action === 'cheer' && <circle cx="50" cy="65" r="5" fill="#f87171" />}
    </svg>
  );

  const getSVG = () => {
    switch (theme) {
      case 'blue': return HachiwareSVG;
      case 'yellow': return UsagiSVG;
      case 'pink':
      default: return ChiikawaSVG;
    }
  };

  const getAnimation = () => {
    switch (action) {
      case 'peek':
        return {
          initial: { y: 100, rotate: 10 },
          animate: { y: 0, rotate: 0 },
          transition: { type: 'spring', stiffness: 80, delay: 0.5 }
        };
      case 'dance':
        return {
          initial: { y: 20 },
          animate: { y: [0, -20, 0], rotate: [-5, 5, -5] },
          transition: { repeat: Infinity, duration: 1.5 }
        };
      case 'sleep':
        return {
          initial: { scale: 0.9 },
          animate: { scale: [0.9, 1, 0.9], opacity: 0.8 },
          transition: { repeat: Infinity, duration: 3 }
        };
      case 'cheer':
        return {
          initial: { scale: 0.5, opacity: 0 },
          animate: { scale: [1, 1.2, 1], opacity: 1, rotate: [0, -10, 10, 0] },
          transition: { duration: 0.5, type: 'spring' }
        };
      default:
        return {};
    }
  };

  return (
    <motion.div
      className="w-32 h-32 absolute z-20 pointer-events-none"
      style={{ 
        bottom: '-10px', 
        right: action === 'peek' ? '20px' : '-10px',
        transformOrigin: 'bottom center'
      }}
      {...getAnimation()}
    >
      {getSVG()}
    </motion.div>
  );
};
