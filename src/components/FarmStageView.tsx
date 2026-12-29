import React, { useState } from 'react';
import { Eye, Heart, Pause, Play, RotateCw, SkipForward, Sparkles, Volume2, VolumeX } from 'lucide-react';
import {
  BREEDS,
  KEY_MILESTONES,
  LOCKDOWN_START_DAY,
  OPTIMAL_TEMP_MAX_F,
  OPTIMAL_TEMP_MIN_F,
  TOTAL_INCUBATION_DAYS,
  fToC,
  getDaylightPhase,
  getStageForDay,
} from '../data/incubationData';
import { EnvEvaluation, EnvironmentState, EggEntity, SimSpeed } from '../types/farm';
import { CartoonChickSvg, CartoonEggSvg, FarmerSvg, MotherHenSvg, RoosterSvg } from './CartoonCharacters';

const COOP_BG = '/src/assets/images/coop_interior_nest_bg_1798543364643.jpg';
const YARD_BG = '/src/assets/images/farm_coop_day_bg_1798543363431.jpg';

interface FarmStageViewProps {
  simDay: number;
  simHour: number;
  simClock: string;
  isRunning: boolean;
  speed: SimSpeed;
  soundEnabled: boolean;
  environment: EnvironmentState;
  evaluation: EnvEvaluation;
  eggs: EggEntity[];
  selectedEggId: string;
  totalTurns: number;
  onToggleRun: () => void;
  onSetSpeed: (speed: SimSpeed) => void;
  onStepDay: () => void;
  onJumpToDay: (day: number) => void;
  onToggleSound: () => void;
  onChangeTemp: (tempF: number) => void;
  onChangeHumidity: (humidity: number) => void;
  onToggleAutoTurn: () => void;
  onTurnEggs: () => void;
  onSelectEgg: (eggId: string) => void;
  onOpenCandler: (eggId: string) => void;
  onTapEggAction: (eggId: string) => void;
  onHenClick: () => void;
  onRoosterClick: () => void;
}

export const FarmStageView: React.FC<FarmStageViewProps> = ({
  simDay,
  simHour,
  simClock,
  isRunning,
  speed,
  soundEnabled,
  environment,
  evaluation,
  eggs,
  selectedEggId,
  totalTurns,
  onToggleRun,
  onSetSpeed,
  onStepDay,
  onJumpToDay,
  onToggleSound,
  onChangeTemp,
  onChangeHumidity,
  onToggleAutoTurn,
  onTurnEggs,
  onSelectEgg,
  onOpenCandler,
  onTapEggAction,
  onHenClick,
  onRoosterClick,
}) => {
  const [sceneMode, setSceneMode] = useState<'coop' | 'yard'>('coop');
  const [floatingBurstId, setFloatingBurstId] = useState<string | null>(null);
  const [roosterCrow, setRoosterCrow] = useState(false);

  const stage = getStageForDay(simDay);
  const daylight = getDaylightPhase(simHour);
  const selectedEgg = eggs.find((e) => e.id === selectedEggId) ?? eggs[0];
  const selectedBreed = BREEDS[selectedEgg.breedId];
  const hatchedEggs = eggs.filter((e) => e.status === 'hatched');
  const progressPct = Math.min(100, ((simDay - 1 + simHour / 24) / (TOTAL_INCUBATION_DAYS - 1)) * 100);
  const isLockdown = simDay >= LOCKDOWN_START_DAY;

  const tempRangePct = ((environment.temperatureF - 94) / (104 - 94)) * 100;
  const humRangePct = ((environment.humidityPct - 20) / (90 - 20)) * 100;

  const triggerBurst = (key: string) => {
    setFloatingBurstId(key);
    window.setTimeout(() => setFloatingBurstId((prev) => (prev === key ? null : prev)), 950);
  };

  const handleEggClick = (egg: EggEntity) => {
    onSelectEgg(egg.id);
    if (egg.status === 'external_pip' || egg.status === 'hatching') {
      onTapEggAction(egg.id);
      triggerBurst(egg.id);
    } else if (egg.status === 'hatched') {
      onTapEggAction(egg.id);
      triggerBurst(egg.id);
    }
  };

  const handleRooster = () => {
    setRoosterCrow(true);
    onRoosterClick();
    window.setTimeout(() => setRoosterCrow(false), 620);
  };

  const handleHen = () => {
    onHenClick();
    triggerBurst('hen');
  };

  const bgImage = sceneMode === 'coop' ? COOP_BG : YARD_BG;

  return (
    <div className="space-y-6">
      {/* Main Two-Zone Interactive Sandbox */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
        {/* LEFT / PRIMARY STAGE (8 of 12 columns on xl) */}
        <section className="xl:col-span-8 flex flex-col gap-3">
          {/* Interactive Farm & Coop Stage Frame */}
          <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden border-2 border-[#D4C1A1] bg-[#E8DBC5] shadow-sm">
            {/* Hand-painted Storybook Background */}
            <img
              src={bgImage}
              alt={sceneMode === 'coop' ? 'Sunlit wooden chicken coop interior' : 'Sunny farm yard with red barn and meadow'}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover select-none"
            />

            {/* Day / Golden Hour / Cozy Night Lighting Wash */}
            <div
              className={`absolute inset-0 bg-gradient-to-b ${daylight.overlayClass} pointer-events-none transition-colors duration-700`}
            />

            {/* Hanging Warm Heat Lamp Glow inside Coop */}
            {sceneMode === 'coop' && (
              <div
                className="absolute left-1/2 -top-6 -translate-x-1/2 w-[56%] h-[78%] rounded-full pointer-events-none anim-lamp-glow"
                style={{
                  background: `radial-gradient(circle at 50% 18%, rgba(255, 206, 107, ${
                    daylight.lampOpacity * 0.55
                  }) 0%, rgba(248, 165, 62, ${daylight.lampOpacity * 0.2}) 45%, transparent 72%)`,
                }}
              />
            )}

            {/* Top Stage Bar: Subtle Scene Switcher & Live Clock */}
            <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-20">
              <div className="flex items-center gap-1 p-1 bg-[#FFFDF8]/92 backdrop-blur-sm rounded-lg border border-[#D4C1A1]">
                <button
                  type="button"
                  onClick={() => setSceneMode('coop')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    sceneMode === 'coop'
                      ? 'bg-[#C84B31] text-white'
                      : 'text-[#2D1F14] hover:bg-[#F3EADB]'
                  }`}
                >
                  Coop Nest
                </button>
                <button
                  type="button"
                  onClick={() => setSceneMode('yard')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    sceneMode === 'yard'
                      ? 'bg-[#3D7A4F] text-white'
                      : 'text-[#2D1F14] hover:bg-[#F3EADB]'
                  }`}
                >
                  Barn Yard
                </button>
              </div>

              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#FFFDF8]/92 backdrop-blur-sm border border-[#D4C1A1] text-xs text-[#2D1F14]">
                <span className="font-mono font-semibold tabular-nums">Day {simDay}</span>
                <span className="text-[#B8A082]" aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{simClock}</span>
                <span className="hidden sm:inline text-[#B8A082]" aria-hidden="true">·</span>
                <span className="hidden sm:inline font-medium text-[#634E3D]">{daylight.label}</span>
              </div>
            </div>

            {/* Rooster Pip in Barn Yard view */}
            {sceneMode === 'yard' && (
              <button
                type="button"
                onClick={handleRooster}
                title="Say hello to Pip the Rooster"
                className="absolute left-[14%] bottom-[22%] w-[13%] min-w-[68px] cursor-pointer transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E09F24] rounded-full z-10"
              >
                <RoosterSvg crowing={roosterCrow} className="w-full h-auto drop-shadow-md" />
              </button>
            )}

            {/* Farmer Barnaby + Friendly Live Speech Bubble (Top-Right / Right Edge) */}
            <div className="hidden sm:flex flex-col items-end absolute right-[2.5%] bottom-[6%] z-20 pointer-events-none">
              <div className="relative mb-1.5 mr-4 max-w-[215px] rounded-xl bg-[#FFFDF8]/95 border-2 border-[#2D1F14] px-3 py-2 text-[12px] leading-snug text-[#2D1F14] shadow-md">
                <p className="font-medium">{evaluation.farmerNote}</p>
                {/* Speech bubble tail */}
                <span
                  aria-hidden="true"
                  className="absolute -bottom-2 right-7 w-3.5 h-3.5 rotate-45 bg-[#FFFDF8] border-r-2 border-b-2 border-[#2D1F14]"
                />
              </div>
              <div className="w-[108px] lg:w-[126px] drop-shadow-lg">
                <FarmerSvg mood={evaluation.overallMood} className="w-full h-auto" />
              </div>
            </div>

            {/* Mother Hen Henny perched beside the nest */}
            <button
              type="button"
              onClick={handleHen}
              title="Give Henny a pat"
              className="absolute left-[4%] sm:left-[7%] bottom-[13%] sm:bottom-[15%] w-[24%] sm:w-[21%] min-w-[96px] max-w-[164px] z-20 cursor-pointer transition-transform hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E09F24] rounded-full"
            >
              <MotherHenSvg mood={evaluation.overallMood} className="w-full h-auto drop-shadow-lg" />
              {floatingBurstId === 'hen' && (
                <span className="absolute -top-2 left-1/2 -translate-x-1/2 text-[#C84B31] anim-float-up pointer-events-none">
                  <Heart className="w-6 h-6 fill-[#C84B31]" />
                </span>
              )}
            </button>

            {/* Center Woven Straw Nest + 6 Interactive Cartoon Eggs */}
            <div className="absolute left-1/2 sm:left-[47%] -translate-x-1/2 bottom-[5%] sm:bottom-[6%] w-[68%] sm:w-[53%] max-w-[440px] z-20">
              {/* Cozy Hatched Chicks hopping just above/behind the nest rim */}
              {hatchedEggs.length > 0 && (
                <div className="absolute -top-11 sm:-top-14 left-0 right-0 flex items-end justify-center gap-1 pointer-events-none">
                  {hatchedEggs.slice(0, 5).map((egg) => (
                    <button
                      key={`chick-${egg.id}`}
                      type="button"
                      onClick={() => handleEggClick(egg)}
                      className="pointer-events-auto cursor-pointer relative transition-transform hover:scale-110 focus-visible:outline-none"
                      title={`${egg.chickName} (${BREEDS[egg.breedId].name})`}
                    >
                      <CartoonChickSvg
                        breed={BREEDS[egg.breedId]}
                        size={52}
                        hopping={floatingBurstId === egg.id}
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* Straw Nest Back Rim */}
              <div className="relative pt-3 pb-5 px-3 sm:px-5 rounded-[50%_50%_46%_46%/58%_58%_42%_42%] bg-gradient-to-b from-[#DFAB4B] via-[#C68930] to-[#96611E] border-[3px] border-[#2D1F14] shadow-xl">
                {/* Inner soft hay bed */}
                <div className="relative rounded-[50%_50%_44%_44%/60%_60%_40%_40%] bg-gradient-to-b from-[#9B6622] to-[#744814] border-2 border-[#5A360D] px-2 pt-3 pb-2">
                  {/* Decorative straw tufts */}
                  <div className="pointer-events-none absolute inset-x-3 -bottom-2 flex justify-between opacity-90">
                    <span className="w-7 h-1.5 rounded-full bg-[#EBC269] rotate-12 border border-[#2D1F14]" />
                    <span className="w-9 h-1.5 rounded-full bg-[#E2B24F] -rotate-6 border border-[#2D1F14]" />
                    <span className="w-7 h-1.5 rounded-full bg-[#F1CA76] rotate-6 border border-[#2D1F14]" />
                  </div>

                  {/* 6 Interactive Eggs Grid inside Nest */}
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-1 sm:gap-1.5 items-end justify-items-center relative z-10">
                    {eggs.map((egg) => {
                      const breed = BREEDS[egg.breedId];
                      const isSelected = egg.id === selectedEgg.id;
                      const isActionReady = egg.status === 'external_pip' || egg.status === 'hatching';
                      return (
                        <button
                          key={egg.id}
                          type="button"
                          onClick={() => handleEggClick(egg)}
                          className="group relative flex flex-col items-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFDF8] rounded-xl"
                          aria-label={`${egg.label} - ${breed.name}, ${egg.status.replace('_', ' ')}`}
                        >
                          <div className="w-11 h-14 sm:w-12 sm:h-15 transition-transform duration-150 group-hover:-translate-y-1">
                            <CartoonEggSvg
                              breed={breed}
                              status={egg.status}
                              hatchProgress={egg.hatchProgress}
                              selected={isSelected}
                              restAngle={egg.restAngle}
                              turnAnimTick={egg.turnAnimTick}
                              showWarmGlow={isSelected || isActionReady}
                              className="w-full h-full"
                            />
                          </div>
                          {isActionReady && (
                            <span className="absolute -top-3 px-1.5 py-0.5 rounded bg-[#C84B31] text-white text-[9px] font-bold leading-none whitespace-nowrap shadow">
                              Tap!
                            </span>
                          )}
                          {floatingBurstId === egg.id && (
                            <span className="absolute -top-5 text-[#FFF0A6] anim-float-up pointer-events-none">
                              <Sparkles className="w-5 h-5" />
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Nest nameplate */}
                <div className="mt-1.5 flex items-center justify-center gap-2 text-[11px] font-semibold text-[#FFFDF8]">
                  <span>{isLockdown ? 'Lockdown nest' : 'Incubating nest'}</span>
                  <span aria-hidden="true" className="opacity-70">·</span>
                  <span className="font-mono tabular-nums">{hatchedEggs.length}/6 hatched</span>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Farmer Tip (visible only on small screens where speech bubble hides) */}
          <div className="sm:hidden flex items-center gap-3 rounded-xl bg-[#FFFDF8] border border-[#E8DBC5] p-3">
            <div className="w-12 shrink-0">
              <FarmerSvg mood={evaluation.overallMood} className="w-full h-auto" />
            </div>
            <p className="text-xs leading-relaxed text-[#2D1F14] font-medium">{evaluation.farmerNote}</p>
          </div>

          {/* Selected Egg Spotlight Strip (clean unboxed metadata + actions) */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-[#FFFDF8] border border-[#E8DBC5] px-4 py-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-11 h-12 shrink-0 flex items-center justify-center">
                {selectedEgg.status === 'hatched' ? (
                  <CartoonChickSvg breed={selectedBreed} size={46} />
                ) : (
                  <CartoonEggSvg
                    breed={selectedBreed}
                    status={selectedEgg.status}
                    hatchProgress={selectedEgg.hatchProgress}
                    restAngle={0}
                    className="w-10 h-12"
                  />
                )}
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <h3 className="text-base font-bold text-[#2D1F14]">
                    {selectedEgg.status === 'hatched' ? selectedEgg.chickName : selectedEgg.label}
                  </h3>
                  <span className="text-xs text-[#634E3D]">{selectedBreed.name}</span>
                </div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#634E3D] tabular-nums">
                  <span>
                    {selectedEgg.status === 'hatched'
                      ? `Hatched Day ${selectedEgg.hatchedDay ?? 21}`
                      : selectedEgg.status === 'hatching'
                        ? `Zipping ${Math.round(selectedEgg.hatchProgress)}%`
                        : selectedEgg.status === 'external_pip'
                          ? 'External pip crack'
                          : selectedEgg.status === 'internal_pip'
                            ? 'Internal pip breathing'
                            : `Vitality ${Math.round(selectedEgg.health)}%`}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {selectedEgg.status === 'hatched'
                      ? selectedBreed.temperament
                      : `Turned ${selectedEgg.turnsToday}/3 today`}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {(selectedEgg.status === 'external_pip' || selectedEgg.status === 'hatching') && (
                <button
                  type="button"
                  onClick={() => handleEggClick(selectedEgg)}
                  className="px-3.5 py-2 rounded-lg bg-[#C84B31] hover:bg-[#A53821] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Help Hatch
                </button>
              )}
              {selectedEgg.status !== 'hatched' && (
                <button
                  type="button"
                  onClick={() => onOpenCandler(selectedEgg.id)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2D1F14] hover:bg-[#463122] text-[#FFFDF8] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  Candle Egg
                </button>
              )}
            </div>
          </div>
        </section>

        {/* RIGHT CONTROL & CONCEPT DECK (4 of 12 columns on xl) */}
        <aside className="xl:col-span-4 rounded-2xl bg-[#FFFDF8] border border-[#E8DBC5] p-5 flex flex-col justify-between gap-5">
          <div className="space-y-5">
            {/* Stage Heading & Time Controls */}
            <div className="pb-4 border-b border-[#EFE5D5] space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-[#634E3D] tabular-nums">
                    Stage {stage.stageNumber} of 6 · Day {Math.min(simDay, TOTAL_INCUBATION_DAYS)} of {TOTAL_INCUBATION_DAYS}
                  </p>
                  <h2 className="text-2xl font-bold tracking-tight text-[#2D1F14] leading-tight mt-0.5">
                    {stage.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onToggleSound}
                  className="p-2.5 rounded-lg border border-[#E8DBC5] text-[#2D1F14] hover:bg-[#F5EEE2] transition-colors shrink-0 cursor-pointer"
                  aria-label={soundEnabled ? 'Mute farm sounds' : 'Enable farm sounds'}
                  title={soundEnabled ? 'Mute farm sounds' : 'Enable farm sounds'}
                >
                  {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-[#8C7561]" />}
                </button>
              </div>

              <p className="text-[13.5px] leading-relaxed text-[#4F3E30]">{stage.summary}</p>

              {/* Playback Toolbar */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={onToggleRun}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isRunning
                      ? 'bg-[#2D1F14] text-[#FFFDF8] hover:bg-[#463122]'
                      : 'bg-[#3D7A4F] text-white hover:bg-[#316340]'
                  }`}
                >
                  {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  {isRunning ? 'Pause' : 'Resume'}
                </button>

                <div className="flex items-center p-0.5 rounded-lg bg-[#F3EADB] border border-[#E8DBC5]">
                  {([1, 4, 12] as SimSpeed[]).map((spd) => (
                    <button
                      key={spd}
                      type="button"
                      onClick={() => onSetSpeed(spd)}
                      className={`px-2.5 py-1.5 rounded-md text-xs font-mono font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        speed === spd
                          ? 'bg-[#FFFDF8] text-[#2D1F14] shadow-sm'
                          : 'text-[#634E3D] hover:text-[#2D1F14]'
                      }`}
                    >
                      {spd}x
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={onStepDay}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-[#D4C1A1] bg-[#FFFDF8] hover:bg-[#F5EEE2] text-xs font-semibold text-[#2D1F14] transition-colors whitespace-nowrap shrink-0 cursor-pointer ml-auto"
                >
                  +1 Day
                  <SkipForward className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Temperature Control */}
            <div className="space-y-2">
              <div className="flex items-baseline justify-between gap-2">
                <label htmlFor="temp-slider" className="text-sm font-semibold text-[#2D1F14]">
                  Temperature
                </label>
                <div className="flex items-center gap-2 text-xs tabular-nums">
                  <span className="font-mono font-semibold text-[#2D1F14]">
                    {environment.temperatureF.toFixed(1)}°F ({fToC(environment.temperatureF).toFixed(1)}°C)
                  </span>
                  <span aria-hidden="true" className="text-[#C7B49B]">·</span>
                  <span
                    className={`font-semibold ${
                      evaluation.tempStatus === 'optimal'
                        ? 'text-[#3D7A4F]'
                        : evaluation.tempStatus === 'danger_cold' || evaluation.tempStatus === 'danger_hot'
                          ? 'text-[#B53420]'
                          : 'text-[#B5720C]'
                    }`}
                  >
                    {evaluation.tempLabel}
                  </span>
                </div>
              </div>
              <input
                id="temp-slider"
                type="range"
                min={94}
                max={104}
                step={0.1}
                value={environment.temperatureF}
                onChange={(e) => onChangeTemp(parseFloat(e.target.value))}
                className="farm-slider"
                style={{
                  background: `linear-gradient(90deg, #5691B5 0%, #3D7A4F 50%, #3D7A4F 63%, #C84B31 100%)`,
                }}
              />
              <div className="flex justify-between text-[11px] text-[#634E3D] font-mono tabular-nums">
                <span>94.0°F</span>
                <span className="font-sans font-medium text-[#3D7A4F]">
                  Target {OPTIMAL_TEMP_MIN_F}–{OPTIMAL_TEMP_MAX_F}°F
                </span>
                <span>104.0°F</span>
              </div>
              <span className="sr-only">{Math.round(tempRangePct)} percent of slider range</span>
            </div>

            {/* Humidity Control */}
            <div className="space-y-2">
              <div className="flex items-baseline justify-between gap-2">
                <label htmlFor="humidity-slider" className="text-sm font-semibold text-[#2D1F14]">
                  Humidity
                </label>
                <div className="flex items-center gap-2 text-xs tabular-nums">
                  <span className="font-mono font-semibold text-[#2D1F14]">{environment.humidityPct}%</span>
                  <span aria-hidden="true" className="text-[#C7B49B]">·</span>
                  <span
                    className={`font-semibold ${
                      evaluation.humidityStatus === 'optimal' ? 'text-[#3D7A4F]' : 'text-[#B5720C]'
                    }`}
                  >
                    {evaluation.humidityLabel}
                  </span>
                </div>
              </div>
              <input
                id="humidity-slider"
                type="range"
                min={20}
                max={90}
                step={1}
                value={environment.humidityPct}
                onChange={(e) => onChangeHumidity(parseInt(e.target.value, 10))}
                className="farm-slider"
                style={{
                  background: isLockdown
                    ? `linear-gradient(90deg, #D98E14 0%, #D98E14 60%, #3D7A4F 65%, #3D7A4F 79%, #337497 100%)`
                    : `linear-gradient(90deg, #D98E14 0%, #3D7A4F 36%, #3D7A4F 50%, #337497 100%)`,
                }}
              />
              <div className="flex justify-between text-[11px] text-[#634E3D] font-mono tabular-nums">
                <span>20%</span>
                <span className="font-sans font-medium text-[#3D7A4F]">
                  {isLockdown ? 'Lockdown target 65–75%' : 'Days 1–17 target 45–55%'}
                </span>
                <span>90%</span>
              </div>
              <span className="sr-only">{Math.round(humRangePct)} percent of slider range</span>
            </div>

            {/* Egg Turning Control */}
            <div className="pt-3 border-t border-[#EFE5D5] flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-[#2D1F14]">Egg turning</p>
                <p className="text-xs text-[#634E3D]">
                  {isLockdown
                    ? 'Paused automatically for Lockdown (Day 18+)'
                    : `${totalTurns} total turns · aim for 3 a day`}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {!isLockdown && (
                  <button
                    type="button"
                    onClick={onToggleAutoTurn}
                    className={`px-2.5 py-1.5 rounded-md text-xs font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
                      environment.autoTurn
                        ? 'bg-[#E9F3EC] border-[#B6D5BE] text-[#2F633F]'
                        : 'bg-[#FFFDF8] border-[#D4C1A1] text-[#634E3D]'
                    }`}
                  >
                    Auto {environment.autoTurn ? 'On' : 'Off'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={onTurnEggs}
                  disabled={isLockdown}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#D98E14] hover:bg-[#BE7B10] disabled:bg-[#E8DBC5] disabled:text-[#8E7C69] text-white text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer disabled:cursor-not-allowed"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                  Turn
                </button>
              </div>
            </div>
          </div>

          {/* Concise Contextual Tip */}
          <div className="rounded-xl bg-[#F7F1E5] px-4 py-3 text-xs leading-relaxed text-[#4E3C2E]">
            <span className="font-semibold text-[#2D1F14]">Coop note: </span>
            {stage.farmTip}
          </div>
        </aside>
      </div>

      {/* 21-Day Interactive Milestone Timeline */}
      <section className="rounded-2xl bg-[#FFFDF8] border border-[#E8DBC5] p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
          <div>
            <h3 className="text-lg font-bold text-[#2D1F14]">21-Day Incubation Timeline</h3>
            <p className="text-xs text-[#634E3D]">Click any milestone to jump right to that day and observe the embryo.</p>
          </div>
          <span className="text-xs font-mono text-[#634E3D] tabular-nums">
            {Math.round(progressPct)}% complete
          </span>
        </div>

        <div className="relative pt-2 pb-1">
          {/* Track */}
          <div className="h-2.5 w-full rounded-full bg-[#EFE5D5] overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#D98E14] via-[#3D7A4F] to-[#C84B31] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          {/* Milestone Buttons */}
          <div className="mt-3 grid grid-cols-4 sm:grid-cols-7 gap-2">
            {KEY_MILESTONES.map((m) => {
              const reached = simDay >= m.day;
              const isCurrent = Math.abs(simDay - m.day) <= 0;
              return (
                <button
                  key={m.day}
                  type="button"
                  onClick={() => onJumpToDay(m.day)}
                  className={`flex flex-col items-center py-2 px-2 rounded-lg border text-center transition-colors cursor-pointer ${
                    isCurrent
                      ? 'bg-[#2D1F14] border-[#2D1F14] text-[#FFFDF8]'
                      : reached
                        ? 'bg-[#E9F3EC] border-[#B6D5BE] text-[#2D1F14] hover:bg-[#DCECE0]'
                        : 'bg-[#FCF8F0] border-[#E8DBC5] text-[#634E3D] hover:bg-[#F3EADB]'
                  }`}
                >
                  <span className="text-[11px] font-mono font-semibold tabular-nums">Day {m.day}</span>
                  <span className="text-xs font-medium leading-tight mt-0.5 whitespace-nowrap">{m.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
