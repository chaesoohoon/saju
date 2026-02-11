import React from 'react';
import { SlideData } from '../types';
import { motion } from 'framer-motion';

interface SlideRendererProps {
  data: SlideData;
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export const SlideRenderer: React.FC<SlideRendererProps> = ({ data }) => {
  const Icon = data.content[0]?.icon;

  // Intro Slide
  if (data.type === 'intro') {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center px-4 z-10">
        {Icon && (
          <motion.div 
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.2 }}
            className="mb-10 p-8 bg-gradient-to-br from-white/10 to-white/5 rounded-full border border-white/20 backdrop-blur-xl shadow-[0_0_50px_rgba(255,255,255,0.1)]"
          >
            <Icon size={80} className="text-white drop-shadow-lg" />
          </motion.div>
        )}
        <motion.h1 
          className="text-6xl md:text-8xl font-black text-white mb-6 drop-shadow-2xl tracking-tight"
          variants={itemVariants}
        >
          {data.title}
        </motion.h1>
        <motion.p 
          className="text-2xl md:text-3xl text-gray-100 font-bold max-w-3xl leading-relaxed drop-shadow-md bg-clip-text"
          variants={itemVariants}
        >
          {data.subtitle}
        </motion.p>
        <motion.div 
          className="mt-16 h-1.5 bg-gradient-to-r from-transparent via-white to-transparent rounded-full opacity-50"
          initial={{ width: 0 }}
          animate={{ width: 120 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        />
      </div>
    );
  }

  // Grid Layout (Keywords)
  if (data.type === 'keywords') {
    return (
      <div className="flex flex-col h-full justify-center px-6 md:px-12 z-10">
        <div className="mb-12 text-center md:text-left">
          <motion.span className="text-lg font-bold tracking-[0.2em] text-orange-300 uppercase mb-3 block drop-shadow-md" variants={itemVariants}>
            {data.subtitle}
          </motion.span>
          <motion.h2 className="text-5xl md:text-6xl font-black text-white mb-4 drop-shadow-xl" variants={itemVariants}>
            {data.title}
          </motion.h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {data.content.map((item, idx) => {
            const ItemIcon = item.icon;
            return (
              <motion.div 
                key={idx}
                variants={itemVariants}
                custom={idx}
                className="bg-gray-900/60 backdrop-blur-xl border border-white/10 p-8 rounded-3xl hover:bg-gray-800/80 transition-all duration-300 group shadow-lg hover:shadow-orange-500/10 hover:-translate-y-1"
              >
                {ItemIcon && (
                  <div className="mb-6 p-4 bg-gradient-to-br from-orange-500/30 to-red-500/10 rounded-2xl w-fit group-hover:scale-110 transition-transform duration-300 shadow-inner">
                    <ItemIcon size={36} className="text-orange-100" />
                  </div>
                )}
                <h3 className="text-2xl font-bold text-white mb-3 tracking-tight">{item.heading}</h3>
                <p className="text-gray-200 leading-relaxed text-lg font-medium">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    );
  }

  // Split Layout (Identity, Career, Vision)
  return (
    <div className="flex flex-col md:flex-row h-full items-center px-6 md:px-12 gap-8 md:gap-16 z-10">
      <div className="md:w-1/3 flex flex-col justify-center text-left">
        <motion.div variants={itemVariants}>
          <span className="text-base font-bold tracking-[0.2em] text-blue-300 uppercase mb-3 block drop-shadow-sm">
            {data.subtitle}
          </span>
          <h2 className="text-5xl md:text-7xl font-black text-white mb-8 leading-none drop-shadow-2xl">
            {data.title}
          </h2>
          <div className="w-24 h-2 bg-gradient-to-r from-blue-400 to-transparent rounded-full mb-8 shadow-lg" />
        </motion.div>
      </div>

      <div className="md:w-2/3 grid gap-6 w-full">
        {data.content.map((item, idx) => {
          const ItemIcon = item.icon;
          return (
            <motion.div 
              key={idx}
              variants={itemVariants}
              className="bg-black/40 backdrop-blur-xl border border-white/10 p-8 rounded-3xl flex gap-6 items-start hover:border-white/20 transition-all shadow-xl hover:shadow-2xl"
            >
              {ItemIcon && (
                <div className="p-4 bg-white/10 rounded-2xl shrink-0 shadow-inner border border-white/5">
                  <ItemIcon size={32} className="text-white" />
                </div>
              )}
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 tracking-tight">{item.heading}</h3>
                <p className="text-gray-100 mb-4 leading-relaxed text-lg font-medium opacity-90">{item.description}</p>
                {item.points && (
                  <div className="flex flex-wrap gap-2">
                    {item.points.map((pt, pIdx) => (
                      <span key={pIdx} className="text-sm font-bold px-4 py-1.5 rounded-full bg-white/20 text-white border border-white/10 shadow-sm">
                        {pt}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};