import React from 'react';
import type { TimerMode } from '../types';

interface TimerDisplayProps {
  timeLeft: number;
  totalDuration: number;
  mode: TimerMode;
}

const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
  const secs = (seconds % 60).toString().padStart(2, '0');
  return `${mins}:${secs}`;
};

export const TimerDisplay: React.FC<TimerDisplayProps> = ({ timeLeft, totalDuration, mode }) => {
  const radius = 90;
  const circumference = 2 * Math.PI * radius;
  const progress = totalDuration > 0 ? timeLeft / totalDuration : 0;
  const strokeDashoffset = circumference * (1 - progress);

  const strokeColor = mode === 'WORK' ? 'stroke-orange-500' : 'stroke-blue-400';

  return (
    <div className="relative w-60 h-60 sm:w-64 sm:h-64 flex items-center justify-center mb-8">
      <svg className="absolute w-full h-full" viewBox="0 0 200 200">
        {/* Background Circle */}
        <circle
          cx="100"
          cy="100"
          r={radius}
          fill="none"
          strokeWidth="10"
          className="stroke-blue-900"
        />
        {/* Progress Circle */}
        <circle
          cx="100"
          cy="100"
          r={radius}
          fill="none"
          strokeWidth="10"
          strokeLinecap="round"
          className={`${strokeColor} transform -rotate-90 origin-center transition-all duration-1000`}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
        />
      </svg>
      <div className="z-10 text-center">
        <div className="text-5xl sm:text-6xl font-mono font-bold tracking-tighter">
          {formatTime(timeLeft)}
        </div>
        <div className="text-sm uppercase tracking-widest text-blue-300 mt-1">
          {mode === 'WORK' ? 'Focus' : mode === 'BREAK' ? 'Break' : 'Ready?'}
        </div>
      </div>
    </div>
  );
};