
// All durations are in seconds
export const WORK_DURATION = 25 * 60; 

// --- Game Mechanics ---
export const POINTS_PER_SESSION = 10;
export const POINTS_PER_LEVEL = 100;

// Level names related to creativity
export const LEVEL_NAMES = [
  'Spark',
  'Catalyst',
  'Innovator',
  'Visionary',
  'Dynamo',
  'Maestro',
  'Prodigy',
  'Virtuoso'
];

// Variable break rewards configuration (duration in seconds, probability)
export const BREAK_REWARDS = [
  { duration: 5 * 60, probability: 0.70, name: 'Short Break' },
  { duration: 7 * 60, probability: 0.25, name: 'Super Break' },
  { duration: 10 * 60, probability: 0.05, name: 'Golden Break' },
];

export const TIMER_END_SOUND_URL = "https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg";
