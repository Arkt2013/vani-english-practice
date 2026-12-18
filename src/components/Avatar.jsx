import { useState, useEffect, useRef } from 'react';
import { cn } from '../utils/cn.js';

// SVG Avatar components
const AvatarFace = ({ state, blink, breathing }) => (
  <svg viewBox="0 0 100 100" className="w-64 h-64">
    {/* Face base */}
    <circle 
      cx="50" 
      cy="50" 
      r="45" 
      fill={state === 'speaking' ? '#6366f1' : '#818cf8'} 
      className={cn(
        'transition-all duration-300',
        state === 'thinking' && 'opacity-70',
        state === 'listening' && 'animate-pulse'
      )}
    />
    
    {/* Eyes */}
    <g className={cn(blink ? 'invisible' : 'visible', 'transition-opacity duration-300')}>
      <circle cx="35" cy="45" r="5" fill="#fff" />
      <circle cx="35" cy="45" r="3" fill="#1f2937" />
      <circle cx="65" cy="45" r="5" fill="#fff" />
      <circle cx="65" cy="45" r="3" fill="#1f2937" />
    </g>
    
    {/* Thinking dots */}
    {state === 'thinking' && (
      <g className="animate-float">
        <circle cx="35" cy="65" r="4" fill="#f59e0b" />
        <circle cx="50" cy="65" r="4" fill="#f59e0b" />
        <circle cx="65" cy="65" r="4" fill="#f59e0b" />
      </g>
    )}
    
    {/* Mouth - changes with state */}
    <path 
      d={state === 'idle' ? 'M 30 70 Q 50 85 70 70' : 
         state === 'listening' ? 'M 30 70 Q 50 80 70 70' :
         state === 'thinking' ? 'M 35 70 Q 50 75 65 70' : 
         'M 30 70 Q 50 90 70 70'}
      fill="none" 
      stroke="#1f2937" 
      strokeWidth="4"
      strokeLinecap="round"
      className={cn(
        'transition-all duration-200',
        state === 'speaking' && 'animate-pulse',
        breathing && 'transform-gpu'
      )}
    />
    
    {/* Nose */}
    <line x1="50" y1="50" x2="50" y2="60" stroke="#1f2937" strokeWidth="2" />
  </svg>
);

export default function Avatar({ 
  size = 'md', 
  state = 'idle', 
  onMicLevel = () => {},
  onWord = () => {} 
}) {
  const [blink, setBlink] = useState(false);
  const [breathing, setBreathing] = useState(false);
  const [micLevel, setMicLevel] = useState(0);
  const animationRef = useRef();

  // Simulate breathing animation
  useEffect(() => {
    if (state === 'idle') {
      setBreathing(true);
    }
  }, [state]);

  // Blink randomly
  useEffect(() => {
    let timeout;
    if (state === 'idle') {
      setBlink(false);
      timeout = setTimeout(() => {
        setBlink(Math.random() < 0.3);
      }, 3000 + Math.random() * 2000);
    } else {
      setBlink(false);
    }
    return () => clearTimeout(timeout);
  }, [state]);

  const sizeClasses = {
    sm: 'w-16 h-16',
    md: 'w-24 h-24',
    lg: 'w-32 h-32',
  };

  return (
    <div className={cn('relative inline-block', sizeClasses[size])}>
      <AvatarFace 
        state={state} 
        blink={blink} 
        breathing={breathing}
      />
      {/* Mic level indicator */}
      {state === 'listening' && (
        <div className="absolute -bottom-2 -left-2 -right-2 -top-2 pointer-events-none">
          <div className="absolute inset-0 bg-green-500/20 rounded-full animate-pulse" />
        </div>
      )}
    </div>
  );
}