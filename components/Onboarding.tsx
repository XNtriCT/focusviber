import React from 'react';

interface OnboardingProps {
  onClose: () => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-blue-950 flex flex-col items-center justify-center p-8 text-center z-50 animate-fade-in">
      <div className="max-w-md">
        <h1 className="text-5xl font-bold text-orange-400 mb-4 animate-slide-in">Vibe Focus</h1>
        <p className="text-lg text-blue-200 mb-8 animate-slide-in-delay">
          The smart pomodoro timer that turns work into a game. Stay focused, build streaks, and earn rewards.
        </p>
        <button
          onClick={onClose}
          className="bg-orange-500 text-white font-bold py-4 px-10 rounded-full text-lg hover:bg-orange-600 focus:outline-none focus:ring-4 focus:ring-orange-400/50 transform hover:scale-105 animate-scale-in"
        >
          Let's Vibe
        </button>
      </div>
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slide-in {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes scale-in {
          from { transform: scale(0.9); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .animate-fade-in { animation: fade-in 0.5s ease-out forwards; }
        .animate-slide-in { animation: slide-in 0.5s ease-out 0.2s forwards; opacity: 0; }
        .animate-slide-in-delay { animation: slide-in 0.5s ease-out 0.4s forwards; opacity: 0; }
        .animate-scale-in { animation: scale-in 0.5s ease-out 0.8s forwards; opacity: 0; transform: scale(0.9); }
      `}</style>
    </div>
  );
};
