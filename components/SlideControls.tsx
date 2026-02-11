import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface SlideControlsProps {
  current: number;
  total: number;
  onNext: () => void;
  onPrev: () => void;
}

export const SlideControls: React.FC<SlideControlsProps> = ({ current, total, onNext, onPrev }) => {
  return (
    <div className="absolute bottom-8 right-8 flex items-center space-x-4 z-50">
      <div className="text-white/50 text-sm font-mono tracking-widest">
        {String(current + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
      </div>
      <div className="flex space-x-2">
        <button 
          onClick={onPrev}
          disabled={current === 0}
          className="p-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all active:scale-95"
          aria-label="Previous Slide"
        >
          <ChevronLeft size={24} />
        </button>
        <button 
          onClick={onNext}
          disabled={current === total - 1}
          className="p-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all active:scale-95"
          aria-label="Next Slide"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
};