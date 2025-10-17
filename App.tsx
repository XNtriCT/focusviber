import React, { useState, useEffect, useCallback } from 'react';
import { TimerDisplay } from './components/TimerDisplay';
import { StatsDisplay } from './components/StatsDisplay';
import { BreakModal } from './components/BreakModal';
import { Onboarding } from './components/Onboarding';
import { PlayIcon, PauseIcon, ResetIcon } from './components/icons';
import { WORK_DURATION, POINTS_PER_SESSION, POINTS_PER_LEVEL, LEVEL_NAMES, BREAK_REWARDS, TIMER_END_SOUND_URL } from './constants';
import type { TimerMode, TimerStatus } from './types';

const App: React.FC = () => {
  const [showOnboarding, setShowOnboarding] = useState(() => !localStorage.getItem('hasOnboarded'));
  const [timeLeft, setTimeLeft] = useState(WORK_DURATION);
  const [timerMode, setTimerMode] = useState<TimerMode>('IDLE');
  const [timerStatus, setTimerStatus] = useState<TimerStatus>('PAUSED');
  const [totalDuration, setTotalDuration] = useState(WORK_DURATION);
  
  // Game state
  const [streak, setStreak] = useState(() => Number(localStorage.getItem('streak') || 0));
  const [points, setPoints] = useState(() => Number(localStorage.getItem('points') || 0));
  
  const [isBreakModalOpen, setIsBreakModalOpen] = useState(false);
  const [breakDuration, setBreakDuration] = useState(BREAK_REWARDS[0].duration);

  const level = Math.min(Math.floor(points / POINTS_PER_LEVEL), LEVEL_NAMES.length - 1);
  const levelName = LEVEL_NAMES[level];

  // Persist game state to localStorage
  useEffect(() => {
    localStorage.setItem('streak', streak.toString());
    localStorage.setItem('points', points.toString());
  }, [streak, points]);

  // Main timer logic
  useEffect(() => {
    if (timerStatus !== 'RUNNING') return;

    const timerId = setInterval(() => {
      setTimeLeft(prev => prev > 0 ? prev - 1 : 0);
    }, 1000);

    return () => clearInterval(timerId);
  }, [timerStatus]);

  const determineVariableBreak = useCallback((): number => {
    const random = Math.random();
    let cumulativeProbability = 0;
    for (const reward of BREAK_REWARDS) {
        cumulativeProbability += reward.probability;
        if (random < cumulativeProbability) {
            return reward.duration;
        }
    }
    return BREAK_REWARDS[0].duration; // Fallback
  }, []);

  // Timer completion logic
  useEffect(() => {
    if (timeLeft === 0 && timerStatus === 'RUNNING') {
      new Audio(TIMER_END_SOUND_URL).play().catch(e => console.error("Audio playback failed:", e));
      setTimerStatus('PAUSED');

      if (timerMode === 'WORK') {
        setPoints(p => p + POINTS_PER_SESSION);
        setStreak(s => s + 1);
        const determinedBreak = determineVariableBreak();
        setBreakDuration(determinedBreak);
        setIsBreakModalOpen(true);
      } else if (timerMode === 'BREAK') {
        setTimerMode('IDLE');
        setTimeLeft(WORK_DURATION);
        setTotalDuration(WORK_DURATION);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft, timerStatus, timerMode, determineVariableBreak]);
  
  const handleStartWork = () => {
    setTimerMode('WORK');
    setTimerStatus('RUNNING');
    setTimeLeft(WORK_DURATION);
    setTotalDuration(WORK_DURATION);
  };

  const handlePauseResume = () => {
    if (timerMode === 'IDLE') {
        handleStartWork();
    } else {
        setTimerStatus(prev => (prev === 'RUNNING' ? 'PAUSED' : 'RUNNING'));
    }
  };

  const handleReset = () => {
    if(timerMode === 'WORK' && timerStatus !== 'PAUSED') {
      // Penalty for resetting a work session
      setStreak(0); 
    }
    setTimerStatus('PAUSED');
    setTimerMode('IDLE');
    setTimeLeft(WORK_DURATION);
    setTotalDuration(WORK_DURATION);
  };

  const handleStartBreak = () => {
    setIsBreakModalOpen(false);
    setTimerMode('BREAK');
    setTimerStatus('RUNNING');
    setTimeLeft(breakDuration);
    setTotalDuration(breakDuration);
  };
  
  const handleOnboardingComplete = () => {
    localStorage.setItem('hasOnboarded', 'true');
    setShowOnboarding(false);
  };
  
  if (showOnboarding) {
    return <Onboarding onClose={handleOnboardingComplete} />;
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold text-orange-400">Vibe Focus</h1>
        <p className="text-blue-300">Gamified Pomodoro Timer</p>
      </header>

      <main className="flex flex-col items-center bg-blue-900/30 backdrop-blur-sm p-6 sm:p-8 rounded-2xl shadow-lg border border-blue-800/50 w-full max-w-sm">
        <StatsDisplay streak={streak} points={points} levelName={levelName} />
        <TimerDisplay timeLeft={timeLeft} totalDuration={totalDuration} mode={timerMode} />

        <div className="flex items-center space-x-6">
          <button onClick={handleReset} title="Reset Timer" className="text-blue-400 hover:text-white">
            <ResetIcon className="w-8 h-8" />
          </button>
          <button 
            onClick={handlePauseResume} 
            aria-label={timerStatus === 'RUNNING' ? 'Pause Timer' : 'Start Timer'}
            className="w-20 h-20 flex items-center justify-center bg-orange-500 rounded-full text-white shadow-lg transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-orange-400/50"
          >
            {timerStatus === 'RUNNING' ? <PauseIcon className="w-10 h-10" /> : <PlayIcon className="w-10 h-10" />}
          </button>
          <div className="w-8 h-8"></div>
        </div>
      </main>

      <BreakModal 
        isOpen={isBreakModalOpen} 
        onClose={handleStartBreak} 
        breakDuration={breakDuration} 
      />
      <footer className="absolute bottom-4 text-center text-blue-600 text-sm">
        <p>Created by <a href="https://github.com/XNtriCT" target="_blank" rel="noopener noreferrer" className="underline hover:text-orange-400">XNtriCT</a></p>
      </footer>
    </div>
  );
};

export default App;