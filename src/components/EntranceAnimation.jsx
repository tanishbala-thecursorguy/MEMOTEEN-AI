import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function EntranceAnimation({ onComplete }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [showContent, setShowContent] = useState(false);

  console.log('EntranceAnimation: currentStep =', currentStep, 'showContent =', showContent);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowContent(true);
      console.log('EntranceAnimation: Content now visible');
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (currentStep >= 3) {
      console.log('EntranceAnimation: Animation complete, calling onComplete in 1.5s');
      const timer = setTimeout(() => {
        console.log('EntranceAnimation: Calling onComplete now');
        onComplete();
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [currentStep, onComplete]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep(prev => {
        const nextStep = prev + 1;
        console.log('EntranceAnimation: Progressing to step', nextStep);
        if (nextStep >= 3) {
          clearInterval(interval);
          console.log('EntranceAnimation: Reached final step, clearing interval');
          return nextStep;
        }
        return nextStep;
      });
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  const handleSkip = () => {
    console.log('EntranceAnimation: Skip button clicked, calling onComplete');
    onComplete();
  };

  const steps = [
    { text: "Welcome to Teen AI", icon: "🚪" },
    { text: "Opening your digital locker...", icon: "🔓" },
    { text: "Almost there...", icon: "✨" },
    { text: "Welcome inside!", icon: "🎉" }
  ];

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center z-50">
      {/* Skip button */}
      <button
        onClick={handleSkip}
        className="absolute top-4 right-4 px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-lg transition-colors z-20"
      >
        Skip Animation
      </button>

      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white/20 rounded-full"
            initial={{ 
              x: Math.random() * window.innerWidth, 
              y: Math.random() * window.innerHeight,
              opacity: 0 
            }}
            animate={{ 
              x: Math.random() * window.innerWidth, 
              y: Math.random() * window.innerHeight,
              opacity: [0, 1, 0],
              scale: [0, 1, 0]
            }}
            transition={{ 
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2
            }}
          />
        ))}
      </div>

      {/* Main entrance animation */}
      <div className="relative z-10">
        {/* Doors */}
        <div className="flex items-center justify-center mb-8">
          <motion.div
            className="w-32 h-48 bg-gradient-to-b from-amber-400 to-amber-600 rounded-l-2xl shadow-2xl border-4 border-amber-300"
            initial={{ x: -100, rotateY: 0 }}
            animate={{ 
              x: currentStep >= 1 ? -200 : -100, 
              rotateY: currentStep >= 1 ? -90 : 0 
            }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />
          <motion.div
            className="w-32 h-48 bg-gradient-to-b from-amber-400 to-amber-600 rounded-r-2xl shadow-2xl border-4 border-amber-300"
            initial={{ x: 100, rotateY: 0 }}
            animate={{ 
              x: currentStep >= 1 ? 200 : 100, 
              rotateY: currentStep >= 1 ? 90 : 0 
            }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {showContent && (
            <motion.div
              key={currentStep}
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-6xl mb-4">{steps[currentStep]?.icon}</div>
              <motion.h1 
                className="text-3xl font-bold text-white mb-2"
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                {steps[currentStep]?.text}
              </motion.h1>
              
              {/* Progress bar */}
              <div className="w-64 h-2 bg-white/20 rounded-full mx-auto mt-4 overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-amber-400 to-pink-400 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${((currentStep + 1) / 4) * 100}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Teen AI Logo */}
        <motion.div
          className="absolute -bottom-20 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="text-4xl font-bold text-white mb-2">Teen AI</div>
          <div className="text-white/80 text-sm">Your Digital Memory Locker</div>
        </motion.div>
      </div>

      {/* Debug info - remove in production */}
      <div className="absolute top-4 left-4 text-white text-sm">
        Step: {currentStep}/3
      </div>
    </div>
  );
}
