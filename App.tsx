import React, { useState, useEffect, useCallback } from 'react';
import { SLIDES } from './constants';
import { SlideControls } from './components/SlideControls';
import { SlideRenderer } from './components/SlideRenderer';
import { motion, AnimatePresence } from 'framer-motion';

const themes = {
  water: "bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900", // Deep blue
  wood: "bg-gradient-to-br from-slate-950 via-emerald-950 to-slate-900", // Deep green
  fire: "bg-gradient-to-br from-slate-950 via-red-950 to-slate-900", // Deep red
  dark: "bg-slate-950" // Neutral dark
};

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  const slideCount = SLIDES.length;

  const nextSlide = useCallback(() => {
    if (currentSlide < slideCount - 1) {
      setDirection(1);
      setCurrentSlide((prev) => prev + 1);
    }
  }, [currentSlide, slideCount]);

  const prevSlide = useCallback(() => {
    if (currentSlide > 0) {
      setDirection(-1);
      setCurrentSlide((prev) => prev - 1);
    }
  }, [currentSlide]);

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

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1200 : -1200,
      opacity: 0,
      scale: 0.9
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1200 : -1200,
      opacity: 0,
      scale: 1.1
    })
  };

  const currentTheme = themes[SLIDES[currentSlide].theme];

  return (
    <div className={`relative w-full h-screen overflow-hidden text-white ${currentTheme} transition-colors duration-1000 ease-in-out`}>
      
      {/* Background Ambience */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
        <div className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] rounded-full bg-blue-500/10 blur-[150px] mix-blend-screen" />
        <div className="absolute top-[30%] -right-[10%] w-[50%] h-[50%] rounded-full bg-purple-500/10 blur-[120px] mix-blend-screen" />
        <div className="absolute -bottom-[20%] left-[20%] w-[70%] h-[50%] rounded-full bg-emerald-500/5 blur-[150px] mix-blend-screen" />
      </div>

      <div className="relative w-full h-full max-w-[1600px] mx-auto flex flex-col px-4 md:px-8">
        {/* Header / Logo Area */}
        <header className="absolute top-0 left-0 w-full p-8 z-50 flex justify-between items-center opacity-90">
          <div className="font-black text-2xl tracking-tighter drop-shadow-md">CSH.</div>
          <div className="text-xs font-bold font-mono opacity-70 uppercase tracking-[0.2em] border border-white/20 px-3 py-1 rounded-full bg-black/20 backdrop-blur-sm">
            Portfolio 2024
          </div>
        </header>

        {/* Slide Content Area */}
        <main className="flex-1 relative w-full h-full">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentSlide}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 200, damping: 25 },
                opacity: { duration: 0.3 },
                scale: { duration: 0.4 }
              }}
              className="absolute inset-0 w-full h-full flex items-center justify-center"
            >
              <div className="w-full h-full pt-24 pb-24 flex items-center justify-center">
                <motion.div 
                  className="w-full h-full max-w-6xl mx-auto"
                  initial="hidden"
                  animate="visible"
                  variants={{
                    visible: { transition: { staggerChildren: 0.1 } }
                  }}
                >
                  <SlideRenderer data={SLIDES[currentSlide]} />
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Controls */}
        <SlideControls 
          current={currentSlide} 
          total={slideCount} 
          onNext={nextSlide} 
          onPrev={prevSlide} 
        />
        
        {/* Progress Bar */}
        <div className="absolute bottom-0 left-0 w-full h-1.5 bg-white/10 z-50">
          <motion.div 
            className="h-full bg-gradient-to-r from-blue-400 to-emerald-400"
            initial={{ width: 0 }}
            animate={{ width: `${((currentSlide + 1) / slideCount) * 100}%` }}
            transition={{ duration: 0.5, ease: "circOut" }}
          />
        </div>
      </div>
    </div>
  );
}