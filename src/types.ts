export interface UserProfile {
  name: string;
  email: string;
  age: number;
  weight: number;
  restingBpm: number;
  sleepHours: number;
  gender: string;
  protocol: string;
  goal: string;
}

export interface BiometricSegment {
  key: "kinematic" | "metabolic" | "neural";
  name: string;
  score: number;
  description: string;
  details: string[];
}

export interface KinematicExercise {
  name: string;
  sets: string;
  details: string;
}

export interface KinematicProtocol {
  focusName: string;
  workoutsPerWeek: number;
  recommendations: string[];
  exercises: KinematicExercise[];
}

export interface EngineeredRecovery {
  cryotherapyMinutes: string;
  infraredFrequency: string;
  nutritionSummary: string;
  keyGuidelines: string[];
}

export interface ApexProtocolResult {
  overallScore: number;
  statusTitle: string;
  bioAgeOffset: string;
  segments: BiometricSegment[];
  kinematicProtocol: KinematicProtocol;
  engineeredRecovery: EngineeredRecovery;
}
