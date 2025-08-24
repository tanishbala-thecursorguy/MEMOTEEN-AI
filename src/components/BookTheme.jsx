import React from 'react';
import { motion } from 'framer-motion';

// Book theme context and components
export const BookTheme = {
  // Page flip animation variants
  pageVariants: {
    initial: { rotateY: 0, zIndex: 1 },
    flipped: { rotateY: -180, zIndex: 2 },
    exit: { rotateY: 0, zIndex: 1 }
  },
  
  // Page transition
  pageTransition: {
    type: "spring",
    stiffness: 300,
    damping: 30
  },
  
  // Book cover styles
  cover: "bg-gradient-to-br from-amber-50 to-amber-100 border-2 border-amber-200 shadow-lg",
  
  // Page styles
  page: "bg-white border border-gray-200 shadow-sm",
  
  // Ribbon bookmark
  ribbon: "absolute top-0 right-4 w-2 h-16 bg-red-500 shadow-md",
  
  // Handwritten font simulation
  handwritten: "font-serif italic",
  
  // Paper texture
  paper: "bg-gradient-to-br from-white to-gray-50",
  
  // Vintage photo frame
  polaroid: "bg-white p-2 shadow-md border border-gray-200",
  
  // Tape decoration
  tape: "absolute top-2 left-2 w-8 h-4 bg-yellow-200 opacity-60 transform -rotate-12"
};

// Animated page component
export function AnimatedPage({ children, isFlipped, onFlip, className = "" }) {
  return (
    <motion.div
      className={`${BookTheme.page} ${className} relative overflow-hidden`}
      variants={BookTheme.pageVariants}
      initial="initial"
      animate={isFlipped ? "flipped" : "initial"}
      transition={BookTheme.pageTransition}
      onClick={onFlip}
      style={{ transformStyle: "preserve-3d" }}
    >
      <div className="relative z-10 p-6">
        {children}
      </div>
      {isFlipped && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-amber-50 to-amber-100"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        />
      )}
    </motion.div>
  );
}

// Book cover component
export function BookCover({ children, className = "" }) {
  return (
    <div className={`${BookTheme.cover} ${className} rounded-lg p-6 relative`}>
      <div className={BookTheme.ribbon} />
      {children}
    </div>
  );
}

// Polaroid-style photo frame
export function PolaroidFrame({ children, caption, className = "" }) {
  return (
    <div className={`${BookTheme.polaroid} ${className} inline-block`}>
      <div className="relative">
        {children}
        <div className={BookTheme.tape} />
      </div>
      {caption && (
        <p className="text-center mt-2 text-sm font-serif text-gray-700">
          {caption}
        </p>
      )}
    </div>
  );
}

// Handwritten heading
export function HandwrittenHeading({ children, className = "" }) {
  return (
    <h2 className={`${BookTheme.handwritten} text-2xl font-bold text-gray-800 ${className}`}>
      {children}
    </h2>
  );
}

// Decorative divider
export function DecorativeDivider({ className = "" }) {
  return (
    <div className={`flex items-center justify-center my-6 ${className}`}>
      <div className="w-16 h-px bg-amber-300"></div>
      <div className="mx-4 text-amber-500">❦</div>
      <div className="w-16 h-px bg-amber-300"></div>
    </div>
  );
}

// Book spine decoration
export function BookSpine({ title, className = "" }) {
  return (
    <div className={`${className} bg-gradient-to-b from-amber-200 to-amber-300 p-2 text-center transform -rotate-90 origin-center`}>
      <span className="text-xs font-serif text-amber-800 whitespace-nowrap">
        {title}
      </span>
    </div>
  );
}
