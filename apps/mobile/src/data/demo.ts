import { DemoScenario, Mood, demoBaseline, scenarioReading, calculateWellnessRisk } from '@wellness/core';

export const weekMood = [
  { day: 'M', value: 78 },
  { day: 'T', value: 72 },
  { day: 'W', value: 67 },
  { day: 'T', value: 61 },
  { day: 'F', value: 65 },
  { day: 'S', value: 74 },
  { day: 'S', value: 76 },
];

export function getDemoState(scenario: DemoScenario, mood: Mood) {
  const reading = scenarioReading(scenario);
  return { reading, result: calculateWellnessRisk(reading, demoBaseline, mood), baseline: demoBaseline };
}
