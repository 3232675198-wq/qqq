import React, { useState, useEffect, useCallback } from 'react';
import { SLIDES } from './constants';
import { SlideLayout } from './components/SlideLayout';
import { ChiikawaDecorations } from './components/ChiikawaDecorations';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Home } from 'lucide-react';

const App: React.FC = () => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const totalSlides = SLIDES.length;

  const nextSlide = useCallback(() => {
    setCurrentSlideIndex((prev) => Math.min(prev + 1, totalSlides - 1));
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setCurrentSlideIndex((prev) => Math.max(prev - 1, 0));
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlideIndex(index);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  const currentSlideData = SLIDES[currentSlideIndex];

  return (
    <div className="w-screen h-screen flex flex-col items-center justify-center relative bg-[#fff0f5]">
      
      {/* Dynamic Background */}
      <ChiikawaDecorations theme={currentSlideData.theme || 'pink'} />

      {/* Main Slide Container (4:3 aspect ratio ish) */}
      <div className="w-full max-w-6xl aspect-[16/10] bg-white/40 backdrop-blur-md rounded-[3rem] shadow-2xl border-4 border-white overflow-hidden relative m-4 md:m-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlideIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="w-full h-full"
          >
            <SlideLayout data={currentSlideData} />
          </motion.div>
        </AnimatePresence>
        
        {/* Slide Number Indicator */}
        <div className="absolute bottom-6 right-8 text-slate-400 font-bold text-xl font-mono">
          {currentSlideIndex + 1} / {totalSlides}
        </div>
      </div>

      {/* Navigation Controls (Floating Bar) */}
      <div className="fixed bottom-6 bg-white/80 backdrop-blur rounded-full shadow-lg p-2 flex items-center gap-4 z-50">
        <button 
          onClick={prevSlide}
          disabled={currentSlideIndex === 0}
          className="p-3 hover:bg-pink-100 rounded-full text-slate-600 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronLeft size={24} />
        </button>

        <button 
          onClick={() => goToSlide(0)}
          className="p-3 hover:bg-pink-100 rounded-full text-slate-600 transition-colors"
          title="Home"
        >
          <Home size={20} />
        </button>

        {/* Mini progress dots */}
        <div className="flex gap-2 mx-2">
          {SLIDES.map((_, idx) => (
             <button
                key={idx}
                onClick={() => goToSlide(idx)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${idx === currentSlideIndex ? 'bg-pink-500 w-4' : 'bg-pink-200'}`}
             />
          ))}
        </div>

        <button 
          onClick={nextSlide}
          disabled={currentSlideIndex === totalSlides - 1}
          className="p-3 hover:bg-pink-100 rounded-full text-slate-600 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronRight size={24} />
        </button>
      </div>

    </div>
  );
};

export default App;