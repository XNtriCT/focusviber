import React from 'react';

interface StatsDisplayProps {
  streak: number;
  points: number;
  levelName: string;
}

const StatItem: React.FC<{ icon: string; value: string | number; label: string }> = ({ icon, value, label }) => (
  <div className="flex items-center space-x-2 bg-blue-900/50 rounded-lg px-3 py-2">
    <span className="text-xl sm:text-2xl">{icon}</span>
    <div className="text-left">
      <div className="font-bold text-base sm:text-lg text-orange-400">{value}</div>
      <div className="text-xs text-blue-300 uppercase tracking-wider">{label}</div>
    </div>
  </div>
);

export const StatsDisplay: React.FC<StatsDisplayProps> = ({ streak, points, levelName }) => {
  return (
    <div className="flex justify-center items-center flex-wrap gap-2 mb-8">
      <StatItem icon="🔥" value={streak} label="Streak" />
      <StatItem icon="🌟" value={points} label="Points" />
      <StatItem icon="🏆" value={levelName} label="Level" />
    </div>
  );
};