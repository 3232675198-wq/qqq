
import React from 'react';
import { motion } from 'framer-motion';

// Soft animated blobs and abundant decorations to give that "dreamy/cute" feel
export const ChiikawaDecorations = ({ theme }: { theme: string }) => {
  const colors = {
    pink: ['#fce7f3', '#fbcfe8', '#f9a8d4'],
    blue: ['#e0f2fe', '#bae6fd', '#7dd3fc'],
    yellow: ['#fef9c3', '#fde047', '#facc15'],
  };

  const currentColors = colors[theme as keyof typeof colors] || colors.pink;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Top Left Blob */}
      <motion.div
        className="absolute -top-20 -left-20 w-80 h-80 rounded-full mix-blend-multiply filter blur-2xl opacity-60"
        style={{ backgroundColor: currentColors[0] }}
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 30, 0],
          y: [0, 20, 0],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      {/* Bottom Right Blob */}
      <motion.div
        className="absolute -bottom-20 -right-20 w-96 h-96 rounded-full mix-blend-multiply filter blur-2xl opacity-60"
        style={{ backgroundColor: currentColors[1] }}
        animate={{
          scale: [1, 1.1, 1],
          x: [0, -40, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Center Blob - Subtler */}
      <motion.div
        className="absolute top-1/2 left-1/2 w-full h-full transform -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
        style={{ backgroundColor: currentColors[2] }}
      />

      {/* Vivid Floating Elements */}
      {[...Array(6)].map((_, i) => (
        <motion.div 
          key={i}
          className="absolute text-2xl"
          style={{
             top: `${Math.random() * 80 + 10}%`,
             left: `${Math.random() * 80 + 10}%`,
             opacity: 0.4
          }}
          animate={{ 
             y: [0, -20 - Math.random() * 20, 0], 
             rotate: [0, 10, -10, 0],
             opacity: [0.3, 0.6, 0.3] 
          }}
          transition={{ 
             duration: 3 + Math.random() * 2, 
             repeat: Infinity,
             delay: Math.random() * 2 
          }}
        >
          {['✨', '🌸', '💖', '🎵', '🌱', '☁️'][i % 6]}
        </motion.div>
      ))}
    </div>
  );
};
