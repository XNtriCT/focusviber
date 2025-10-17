
import React from 'react';
import { BREAK_REWARDS } from '../constants';

interface BreakModalProps {
  isOpen: boolean;
  onClose: () => void;
  breakDuration: number;
}

export const BreakModal: React.FC<BreakModalProps> = ({ isOpen, onClose, breakDuration }) => {
  if (!isOpen) return null;

  const reward = BREAK_REWARDS.find(r => r.duration === breakDuration) || BREAK_REWARDS[0];
  const mins = breakDuration / 60;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 animate-fade-in">
      <div className="bg-blue-900 rounded-xl p-8 text-center border border-blue-700 shadow-2xl animate-scale-in">
        <h2 className="text-xl font-bold text-orange-400 mb-2">Session Complete!</h2>
        <p className="text-blue-200 mb-4">You've earned a special reward:</p>
        <div className="bg-blue-950 rounded-lg p-6 mb-6">
          <p className="text-4xl font-bold text-white">{mins} Minute</p>
          <p className="text-lg text-orange-400 font-semibold">{reward.name}</p>
        </div>
        <button
          onClick={onClose}
          className="w-full bg-orange-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-opacity-75 transform hover:scale-105"
        >
          Start Break
        </button>
      </div>
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scale-in {
          from { transform: scale(0.9); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .animate-fade-in { animation: fade-in 0.3s ease-out forwards; }
        .animate-scale-in { animation: scale-in 0.3s ease-out forwards; }
      `}</style>
    </div>
  );
};
