export type BreedId =
  | 'buff_orpington'
  | 'barred_rock'
  | 'silkie'
  | 'rhode_island'
  | 'easter_egger'
  | 'australorp';

export interface BreedProfile {
  id: BreedId;
  name: string;
  shellColor: string;
  shellShadow: string;
  shellSpeckle?: string;
  chickBody: string;
  chickBelly: string;
  chickWing: string;
  chickTuft?: string;
  beakColor: string;
  combColor: string;
  temperament: string;
  favoriteTreat: string;
  defaultNames: string[];
}

export type EggStatus = 'incubating' | 'internal_pip' | 'external_pip' | 'hatching' | 'hatched' | 'resting';

export interface EggEntity {
  id: string;
  slotIndex: number;
  label: string;
  breedId: BreedId;
  /** 0 to 21+ biological development progress in days */
  developmentDays: number;
  /** 0 to 100 health/viability percentage */
  health: number;
  /** Tracks times turned in the current simulation day */
  turnsToday: number;
  /** Visual roll counter so CSS re-triggers turn animation */
  turnAnimTick: number;
  /** Visual offset angle inside nest */
  restAngle: number;
  status: EggStatus;
  /** 0 to 100 hatching crack progression once external pip begins */
  hatchProgress: number;
  /** True once user has candled this egg at least once today or ever */
  candledAtDay: number | null;
  /** Optional assigned chick name */
  chickName: string;
  hatchedDay: number | null;
}

export interface HatchedChick {
  id: string;
  name: string;
  breedId: BreedId;
  hatchedAtLabel: string;
  clutchNumber: number;
  favoriteTreat: string;
  temperament: string;
  pets: number;
  snacks: number;
  /** Paddock normalized coordinates */
  x: number;
  y: number;
  facing: 1 | -1;
}

export interface LogEntry {
  id: string;
  day: number;
  hour: number;
  message: string;
  kind: 'info' | 'milestone' | 'warning' | 'hatch' | 'action';
}

export interface IncubationStageInfo {
  id: string;
  stageNumber: number;
  dayStart: number;
  dayEnd: number;
  title: string;
  shortLabel: string;
  eggSizeNote: string;
  summary: string;
  whatYouSee: string;
  farmTip: string;
  airCellPercent: number;
  candlingMode: 'blastoderm' | 'vessels' | 'eye_limb' | 'feathers' | 'lockdown' | 'hatch';
}

export type ActiveView = 'farm' | 'candler' | 'journal' | 'flock';

export type SimSpeed = 1 | 4 | 12;

export interface EnvironmentState {
  temperatureF: number;
  humidityPct: number;
  autoTurn: boolean;
  isLockdown: boolean;
}

export interface EnvEvaluation {
  tempStatus: 'optimal' | 'cool' | 'warm' | 'danger_cold' | 'danger_hot';
  tempLabel: string;
  humidityStatus: 'optimal' | 'dry' | 'humid';
  humidityLabel: string;
  targetHumidityMin: number;
  targetHumidityMax: number;
  overallMood: 'happy' | 'caution' | 'alert' | 'celebrate';
  farmerNote: string;
}

export interface FarmSaveState {
  clutchNumber: number;
  elapsedHours: number; // 0 to 528+ (21 days = 504 hours)
  speed: SimSpeed;
  isRunning: boolean;
  soundEnabled: boolean;
  environment: EnvironmentState;
  eggs: EggEntity[];
  flock: HatchedChick[];
  logs: LogEntry[];
  unlockedMilestones: string[];
  selectedEggId: string;
  lastTurnHour: number;
  totalTurns: number;
}
