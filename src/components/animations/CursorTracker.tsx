import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

interface CursorTrackerProps {
  children: React.ReactNode;
  className?: string;
  enableTrail?: boolean;
  enableHover?: boolean;
}

const CursorTracker: React.FC<CursorTrackerProps> = ({ 
  children, 
  className = '',
  enableTrail = true,
  enableHover = true
}) => {
  const [isHovering, setIsHovering] = useState(false);
  const [trails, setTrails] = useState<Array<{ x: number; y: number; id: number }>>([]);
  
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  
  const springConfig = { damping: 20, stiffness: 400, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    let trailId = 0;
    
    const updateCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      
      if (enableTrail) {
        setTrails(prev => {
          const newTrail = { x: e.clientX, y: e.clientY, id: trailId++ };
          const newTrails = [newTrail, ...prev.slice(0, 8)];
          return newTrails;
        });
      }
    };
    
    const handleMouseEnter = () => {
      if (enableHover) {
        setIsHovering(true);
      }
    };
    
    const handleMouseLeave = () => {
      if (enableHover) {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', updateCursor);
    
    if (enableHover) {
      document.addEventListener('mouseenter', handleMouseEnter);
      document.addEventListener('mouseleave', handleMouseLeave);
    }

    return () => {
      window.removeEventListener('mousemove', updateCursor);
      if (enableHover) {
        document.removeEventListener('mouseenter', handleMouseEnter);
        document.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, [cursorX, cursorY, enableTrail, enableHover]);

  // Clear old trails periodically
  useEffect(() => {
    const interval = setInterval(() => {
      setTrails(prev => prev.slice(0, 5));
    }, 100);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`relative ${className}`}>
      {children}
      
      {/* Main cursor */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-50 mix-blend-difference"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
      >
        <motion.div
          className="w-4 h-4 bg-white rounded-full"
          animate={{
            scale: isHovering ? 1.5 : 1,
            opacity: isHovering ? 0.8 : 0.6,
          }}
          transition={{ duration: 0.2 }}
          style={{
            transform: 'translate(-50%, -50%)',
          }}
        />
      </motion.div>
      
      {/* Cursor trail */}
      {enableTrail && trails.map((trail, index) => (
        <motion.div
          key={trail.id}
          className="fixed top-0 left-0 pointer-events-none z-40"
          initial={{ 
            x: trail.x,
            y: trail.y,
            scale: 1,
            opacity: 0.6
          }}
          animate={{
            scale: 0.3,
            opacity: 0,
          }}
          transition={{
            duration: 0.6,
            ease: "easeOut"
          }}
          style={{
            transform: 'translate(-50%, -50%)',
          }}
        >
          <div 
            className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-400 to-purple-500"
            style={{
              opacity: Math.max(0, 1 - index * 0.15),
              transform: `scale(${Math.max(0.2, 1 - index * 0.1)})`,
            }}
          />
        </motion.div>
      ))}
      
      {/* Hover ring */}
      {enableHover && isHovering && (
        <motion.div
          className="fixed top-0 left-0 pointer-events-none z-45 mix-blend-difference"
          style={{
            x: cursorXSpring,
            y: cursorYSpring,
          }}
        >
          <motion.div
            className="w-8 h-8 border-2 border-white rounded-full"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.4 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            style={{
              transform: 'translate(-50%, -50%)',
            }}
          />
        </motion.div>
      )}
    </div>
  );
};

export default CursorTracker;
