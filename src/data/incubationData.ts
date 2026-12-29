import { BreedId, BreedProfile, EnvEvaluation, EnvironmentState, EggEntity, IncubationStageInfo } from '../types/farm';

export const TOTAL_INCUBATION_DAYS = 21;
export const LOCKDOWN_START_DAY = 18;
export const OPTIMAL_TEMP_F = 99.5;
export const OPTIMAL_TEMP_MIN_F = 99.0;
export const OPTIMAL_TEMP_MAX_F = 100.3;

export const BREEDS: Record<BreedId, BreedProfile> = {
  buff_orpington: {
    id: 'buff_orpington',
    name: 'Buff Orpington',
    shellColor: '#F3D7B6',
    shellShadow: '#D7B189',
    chickBody: '#F8D46B',
    chickBelly: '#FFF2BC',
    chickWing: '#E5B241',
    beakColor: '#EA8D2C',
    combColor: '#DC5B46',
    temperament: 'Gentle & cuddly',
    favoriteTreat: 'Cracked corn',
    defaultNames: ['Buttercup', 'Sunny', 'Marigold', 'Honey', 'Nugget'],
  },
  barred_rock: {
    id: 'barred_rock',
    name: 'Barred Rock',
    shellColor: '#EBD3BA',
    shellShadow: '#CCA887',
    shellSpeckle: '#B68964',
    chickBody: '#4E4A48',
    chickBelly: '#F6EFE6',
    chickWing: '#3A3735',
    chickTuft: '#EFE6DA',
    beakColor: '#E79A3E',
    combColor: '#D45441',
    temperament: 'Curious explorer',
    favoriteTreat: 'Mealworms',
    defaultNames: ['Pepper', 'Domino', 'Scout', 'Marble', 'Pebble'],
  },
  silkie: {
    id: 'silkie',
    name: 'Silkie Fluff',
    shellColor: '#FAF3E7',
    shellShadow: '#E0D2BE',
    chickBody: '#FFF9F0',
    chickBelly: '#FFFFFF',
    chickWing: '#EDE4D6',
    chickTuft: '#FFFDF9',
    beakColor: '#8B796F',
    combColor: '#9C5E6F',
    temperament: 'Extra puffy lap-chick',
    favoriteTreat: 'Oat flakes',
    defaultNames: ['Cloud', 'Mochi', 'Cotton', 'Puff', 'Biscuit'],
  },
  rhode_island: {
    id: 'rhode_island',
    name: 'Rhode Island Red',
    shellColor: '#D7A078',
    shellShadow: '#B57B54',
    shellSpeckle: '#965F3A',
    chickBody: '#C96D3B',
    chickBelly: '#F3C899',
    chickWing: '#A54E24',
    beakColor: '#E69936',
    combColor: '#D44835',
    temperament: 'Bold little leader',
    favoriteTreat: 'Clover sprouts',
    defaultNames: ['Ginger', 'Rusty', 'Cinnamon', 'Copper', 'Maple'],
  },
  easter_egger: {
    id: 'easter_egger',
    name: 'Easter Egger',
    shellColor: '#CBE0D3',
    shellShadow: '#A2C2B0',
    shellSpeckle: '#84A894',
    chickBody: '#D6A46F',
    chickBelly: '#F9E8C8',
    chickWing: '#9D6C43',
    chickTuft: '#7A5130',
    beakColor: '#D88D38',
    combColor: '#D96452',
    temperament: 'Cheerful chatterbox',
    favoriteTreat: 'Sunflower seeds',
    defaultNames: ['Pip', 'Sage', 'Clover', 'Hazel', 'Wren'],
  },
  australorp: {
    id: 'australorp',
    name: 'Black Australorp',
    shellColor: '#E9CFAF',
    shellShadow: '#C7A681',
    chickBody: '#3C3942',
    chickBelly: '#ECE3D3',
    chickWing: '#2A2730',
    beakColor: '#E09B42',
    combColor: '#CE4F40',
    temperament: 'Calm & friendly',
    favoriteTreat: 'Fresh berries',
    defaultNames: ['Ink', 'Berry', 'Star', 'Velvet', 'Juniper'],
  },
};

export const BREED_ORDER: BreedId[] = [
  'buff_orpington',
  'easter_egger',
  'barred_rock',
  'silkie',
  'rhode_island',
  'australorp',
];

export const INCUBATION_STAGES: IncubationStageInfo[] = [
  {
    id: 'cell_division',
    stageNumber: 1,
    dayStart: 1,
    dayEnd: 3,
    title: 'The Tiny Spark',
    shortLabel: 'Spark',
    eggSizeNote: 'Dot to rice grain',
    summary: 'Warmth wakes up the cells inside the yolk. By Day 3, a microscopic heart starts its first steady beat.',
    whatYouSee: 'Candling shows a glowing warm yolk with a faint reddish bullseye and the very first hair-thin vessels.',
    farmTip: 'Keep the incubator steady at 99.5°F and turn eggs 3 times a day so the embryo floats cleanly in the center.',
    airCellPercent: 12,
    candlingMode: 'blastoderm',
  },
  {
    id: 'blood_vessels',
    stageNumber: 2,
    dayStart: 4,
    dayEnd: 7,
    title: 'Web of Life',
    shortLabel: 'Vessels',
    eggSizeNote: 'Pea to blueberry',
    summary: 'A delicate spider-web of blood vessels branches across the yolk to carry nutrients and oxygen. The dark eye spot appears!',
    whatYouSee: 'Through the candling lamp you will spot branching crimson veins radiating from a tiny bouncing dark dot.',
    farmTip: 'Keep humidity around 45–55% so the egg slowly loses a little moisture and forms a healthy air pocket.',
    airCellPercent: 16,
    candlingMode: 'vessels',
  },
  {
    id: 'forming_chick',
    stageNumber: 3,
    dayStart: 8,
    dayEnd: 12,
    title: 'Wings, Beak & Toes',
    shortLabel: 'Forming',
    eggSizeNote: 'Grape to walnut',
    summary: 'The embryo begins looking unmistakably like a tiny chick! Tiny wing buds, legs, toes, and a soft beak take shape.',
    whatYouSee: 'You can watch the little shadow gracefully swim and wiggle inside the illuminated golden egg.',
    farmTip: 'Gentle daily turning helps strengthen the chick’s muscles and keeps the yolk from sticking to the shell.',
    airCellPercent: 21,
    candlingMode: 'eye_limb',
  },
  {
    id: 'growing_feathers',
    stageNumber: 4,
    dayStart: 13,
    dayEnd: 17,
    title: 'Soft Down & Stretching',
    shortLabel: 'Feathers',
    eggSizeNote: 'Fills most of shell',
    summary: 'Silky down feathers sprout all over, claws harden, and the chick settles into hatching posture with its head near the air cell.',
    whatYouSee: 'Almost the whole egg looks cozy and dark now, with a crisp tilted air pocket glowing warmly at the blunt end.',
    farmTip: 'Last chance for turning! Get ready for Day 18 Lockdown when humidity bumps up to keep the membrane soft.',
    airCellPercent: 27,
    candlingMode: 'feathers',
  },
  {
    id: 'lockdown',
    stageNumber: 5,
    dayStart: 18,
    dayEnd: 20,
    title: 'Lockdown & Internal Pip',
    shortLabel: 'Lockdown',
    eggSizeNote: 'Tucked & breathing',
    summary: 'The chick absorbs the remaining yolk for energy, pauses turning, and pokes its beak into the air cell to take its very first real breaths!',
    whatYouSee: 'Listen closely! You can see a small shadowy beak tip bobbing inside the bright air cell and hear faint peeps.',
    farmTip: 'Stop turning eggs on Day 18 and raise humidity to 65–75%. Higher moisture prevents the shell membrane from drying out.',
    airCellPercent: 32,
    candlingMode: 'lockdown',
  },
  {
    id: 'hatch_day',
    stageNumber: 6,
    dayStart: 21,
    dayEnd: 25,
    title: 'Hatch Day!',
    shortLabel: 'Hatch',
    eggSizeNote: 'Ready to meet the farm',
    summary: 'Using its temporary egg tooth, the chick pecks a tiny hole (external pip), zips around the shell in a ring, and pushes free!',
    whatYouSee: 'Wiggling eggs, spreading star cracks, soft chirps, and damp chicks fluffing up into bright fuzzy puffballs.',
    farmTip: 'Celebrate! Chicks rest a lot during hatching—it is hard work. Click a cracking egg to cheer it on or help zip.',
    airCellPercent: 35,
    candlingMode: 'hatch',
  },
];

export const KEY_MILESTONES = [
  { day: 1, label: 'Set' },
  { day: 3, label: 'Heartbeat' },
  { day: 7, label: 'Vessels' },
  { day: 12, label: 'Beak' },
  { day: 16, label: 'Down' },
  { day: 18, label: 'Lockdown' },
  { day: 21, label: 'Hatch!' },
];

export function getStageForDay(day: number): IncubationStageInfo {
  const clamped = Math.max(1, Math.min(21, Math.floor(day)));
  return (
    INCUBATION_STAGES.find((s) => clamped >= s.dayStart && clamped <= s.dayEnd) ??
    INCUBATION_STAGES[INCUBATION_STAGES.length - 1]
  );
}

export function fToC(fahrenheit: number): number {
  return ((fahrenheit - 32) * 5) / 9;
}

export function evaluateEnvironment(env: EnvironmentState, simDay: number): EnvEvaluation {
  const isLockdown = simDay >= LOCKDOWN_START_DAY;
  const targetHumidityMin = isLockdown ? 65 : 45;
  const targetHumidityMax = isLockdown ? 75 : 55;

  let tempStatus: EnvEvaluation['tempStatus'] = 'optimal';
  let tempLabel = 'Just right';
  if (env.temperatureF < 96.8) {
    tempStatus = 'danger_cold';
    tempLabel = 'Too cold';
  } else if (env.temperatureF < OPTIMAL_TEMP_MIN_F) {
    tempStatus = 'cool';
    tempLabel = 'Slightly cool';
  } else if (env.temperatureF > 102.0) {
    tempStatus = 'danger_hot';
    tempLabel = 'Too hot';
  } else if (env.temperatureF > OPTIMAL_TEMP_MAX_F) {
    tempStatus = 'warm';
    tempLabel = 'Slightly warm';
  }

  let humidityStatus: EnvEvaluation['humidityStatus'] = 'optimal';
  let humidityLabel = 'Just right';
  if (env.humidityPct < targetHumidityMin) {
    humidityStatus = 'dry';
    humidityLabel = isLockdown ? 'Boost humidity' : 'Too dry';
  } else if (env.humidityPct > targetHumidityMax) {
    humidityStatus = 'humid';
    humidityLabel = 'Too humid';
  }

  let overallMood: EnvEvaluation['overallMood'] = 'happy';
  let farmerNote = '';

  if (simDay >= 21) {
    overallMood = 'celebrate';
    farmerNote = 'Hatch day is here! Give any cracking egg a gentle tap to cheer your little chick right out of its shell.';
  } else if (tempStatus === 'danger_cold' || tempStatus === 'danger_hot') {
    overallMood = 'alert';
    farmerNote =
      tempStatus === 'danger_cold'
        ? 'Whoa there! The nest is getting chilly. Nudge the temperature back toward 99.5°F so our eggs stay cozy.'
        : 'Phew, warm coop! Slide the temperature down toward 99.5°F so the embryos do not overheat.';
  } else if (isLockdown && humidityStatus === 'dry') {
    overallMood = 'caution';
    farmerNote = 'It is Lockdown time! Bump humidity up to 65–75% so the inner membrane stays soft for easy pipping.';
  } else if (tempStatus !== 'optimal' || humidityStatus !== 'optimal') {
    overallMood = 'caution';
    farmerNote =
      tempStatus !== 'optimal'
        ? `Aim for 99.5°F for steady growth. Right now the nest reads ${tempLabel.toLowerCase()}.`
        : `Aim for ${targetHumidityMin}–${targetHumidityMax}% humidity for Day ${Math.floor(simDay)}.`;
  } else if (isLockdown) {
    overallMood = 'happy';
    farmerNote = 'Lockdown looks spotless! Turning is paused so each chick can line up toward the air cell and rest up.';
  } else if (simDay >= 3 && simDay < 8) {
    overallMood = 'happy';
    farmerNote = 'The clutch is cozy! Try the Candler view to peek at the tiny pulsing heartbeat and spreading veins.';
  } else {
    overallMood = 'happy';
    farmerNote = 'Warm, steady, and snug! Henny is proud of this nest. Speed up time or step ahead a day whenever you like.';
  }

  return {
    tempStatus,
    tempLabel,
    humidityStatus,
    humidityLabel,
    targetHumidityMin,
    targetHumidityMax,
    overallMood,
    farmerNote,
  };
}

export function createInitialClutch(clutchNumber: number): EggEntity[] {
  const layoutAngles = [-14, -5, 5, 13, -9, 9];
  return BREED_ORDER.slice(0, 6).map((breedId, idx) => {
    const breed = BREEDS[breedId];
    const namePool = breed.defaultNames;
    const pickedName = namePool[(idx + clutchNumber - 1) % namePool.length];
    return {
      id: `clutch-${clutchNumber}-egg-${idx + 1}`,
      slotIndex: idx,
      label: `Egg ${idx + 1}`,
      breedId,
      // Give slight natural stagger so eggs don't hatch at the exact same millisecond
      developmentDays: idx * 0.03,
      health: 96 + (idx % 4),
      turnsToday: 0,
      turnAnimTick: 0,
      restAngle: layoutAngles[idx],
      status: 'incubating',
      hatchProgress: 0,
      candledAtDay: null,
      chickName: pickedName,
      hatchedDay: null,
    };
  });
}

export function formatSimTime(elapsedHours: number): { day: number; hour: number; clock: string } {
  const safeHours = Math.max(0, elapsedHours);
  const day = Math.floor(safeHours / 24) + 1;
  const hour = Math.floor(safeHours % 24);
  const mins = Math.floor(((safeHours % 1) * 60) / 10) * 10;
  const clock = `${String(hour).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
  return { day, hour, clock };
}

export function getDaylightPhase(hour: number): {
  label: string;
  overlayClass: string;
  lampOpacity: number;
  sunPercent: number;
  isNight: boolean;
} {
  const isNight = hour < 6 || hour >= 20;
  if (hour >= 6 && hour < 9) {
    return { label: 'Morning', overlayClass: 'from-amber-200/20 via-transparent to-amber-100/10', lampOpacity: 0.25, sunPercent: 18, isNight: false };
  }
  if (hour >= 9 && hour < 17) {
    return { label: 'Midday', overlayClass: 'from-transparent via-transparent to-transparent', lampOpacity: 0.1, sunPercent: 52, isNight: false };
  }
  if (hour >= 17 && hour < 20) {
    return { label: 'Golden hour', overlayClass: 'from-orange-300/25 via-amber-200/15 to-rose-300/15', lampOpacity: 0.48, sunPercent: 86, isNight: false };
  }
  return { label: 'Cozy night', overlayClass: 'from-indigo-950/48 via-slate-900/38 to-amber-950/28', lampOpacity: 0.9, sunPercent: 50, isNight: true };
}
