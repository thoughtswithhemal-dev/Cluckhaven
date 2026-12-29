import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { CandlerView } from './components/CandlerView';
import { CartoonChickSvg } from './components/CartoonCharacters';
import { FarmStageView } from './components/FarmStageView';
import { FlockView } from './components/FlockView';
import { JournalView } from './components/JournalView';
import { OfflineIndicator, PWAInstallButton } from './components/PWAInstallButton';
import {
  BREEDS,
  LOCKDOWN_START_DAY,
  createInitialClutch,
  evaluateEnvironment,
  formatSimTime,
  getStageForDay,
} from './data/incubationData';
import {
  ActiveView,
  EggEntity,
  FarmSaveState,
  HatchedChick,
  LogEntry,
  SimSpeed,
} from './types/farm';
import {
  playChickPeep,
  playEggTurn,
  playHatchChime,
  playHenCluck,
  playMilestoneChime,
  playRoosterCrow,
  playShellCrack,
} from './utils/farmAudio';

const STORAGE_KEY = 'cluckhaven_farm_save_v1';

function makeLog(day: number, hour: number, message: string, kind: LogEntry['kind']): LogEntry {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    day,
    hour,
    message,
    kind,
  };
}

function createFreshState(existingFlock: HatchedChick[] = [], clutchNumber = 1): FarmSaveState {
  const eggs = createInitialClutch(clutchNumber);
  return {
    clutchNumber,
    elapsedHours: 6, // Start at Day 1, 06:00 sunny morning
    speed: 4,
    isRunning: true,
    soundEnabled: true,
    environment: {
      temperatureF: 99.5,
      humidityPct: 50,
      autoTurn: true,
      isLockdown: false,
    },
    eggs,
    flock: existingFlock,
    logs: [
      makeLog(1, 6, `Clutch #${clutchNumber} tucked warmly into the straw nest. Six farm eggs are incubating!`, 'milestone'),
    ],
    unlockedMilestones: ['cell_division'],
    selectedEggId: eggs[0].id,
    lastTurnHour: 6,
    totalTurns: 0,
  };
}

function loadInitialState(): FarmSaveState {
  if (typeof window === 'undefined') return createFreshState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createFreshState();
    const parsed = JSON.parse(raw) as FarmSaveState;
    if (!parsed || !Array.isArray(parsed.eggs) || parsed.eggs.length === 0) {
      return createFreshState();
    }
    return parsed;
  } catch {
    return createFreshState();
  }
}

export default function App() {
  const [state, setState] = useState<FarmSaveState>(loadInitialState);
  const [activeView, setActiveView] = useState<ActiveView>('farm');
  const [hatchToast, setHatchToast] = useState<{ chickName: string; breedId: EggEntity['breedId'] } | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showHatchToast = useCallback((chickName: string, breedId: EggEntity['breedId']) => {
    setHatchToast({ chickName, breedId });
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setHatchToast(null), 5000);
  }, []);

  // Persist farm state in localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors gracefully
    }
  }, [state]);

  // Derived simulation clock & evaluation
  const { day: simDay, hour: simHour, clock: simClock } = formatSimTime(state.elapsedHours);
  const evaluation = useMemo(
    () => evaluateEnvironment(state.environment, simDay),
    [state.environment, simDay]
  );

  // Core simulation advancement helper
  const advanceSimulation = useCallback(
    (deltaHours: number, current: FarmSaveState): FarmSaveState => {
      const prevTime = formatSimTime(current.elapsedHours);
      const nextElapsed = Math.min(24 * 24, current.elapsedHours + deltaHours);
      const nextTime = formatSimTime(nextElapsed);
      const nextDay = nextTime.day;
      const isLockdown = nextDay >= LOCKDOWN_START_DAY;

      const nextLogs = [...current.logs];
      const nextMilestones = [...current.unlockedMilestones];
      const nextFlock = [...current.flock];
      let nextLastTurn = current.lastTurnHour;
      let nextTotalTurns = current.totalTurns;
      let didHatchAny = false;
      let hatchedSample: { name: string; breedId: EggEntity['breedId'] } | null = null;
      let didMilestone = false;

      // Unlock developmental stage milestones
      const stage = getStageForDay(nextDay);
      if (!nextMilestones.includes(stage.id)) {
        nextMilestones.push(stage.id);
        didMilestone = true;
        nextLogs.unshift(makeLog(nextDay, nextTime.hour, `Entered Stage ${stage.stageNumber}: ${stage.title}.`, 'milestone'));
      }

      // Lockdown transition log
      if (!current.environment.isLockdown && isLockdown) {
        nextLogs.unshift(
          makeLog(nextDay, nextTime.hour, 'Day 18 Lockdown started! Egg turning is paused—boost humidity to 65–75%.', 'warning')
        );
      }

      // Auto-turn roughly every 8 simulation hours before lockdown
      let didAutoTurn = false;
      if (!isLockdown && current.environment.autoTurn && nextElapsed - nextLastTurn >= 8) {
        didAutoTurn = true;
        nextLastTurn = nextElapsed;
        nextTotalTurns += 1;
      }

      // Reset daily turn counter when calendar day rolls over
      const dayChanged = nextDay > prevTime.day;

      // Health drift rate based on temperature & humidity
      const evalNow = evaluateEnvironment(current.environment, nextDay);
      const tempFactor =
        evalNow.tempStatus === 'optimal'
          ? 0.04
          : evalNow.tempStatus === 'cool' || evalNow.tempStatus === 'warm'
            ? -0.05
            : -0.22;
      const humFactor = evalNow.humidityStatus === 'optimal' ? 0.02 : -0.03;
      const growthSpeed =
        evalNow.tempStatus === 'danger_cold'
          ? 0.72
          : evalNow.tempStatus === 'cool'
            ? 0.9
            : evalNow.tempStatus === 'danger_hot'
              ? 1.08
              : 1.0;

      const deltaDays = (deltaHours / 24) * growthSpeed;

      const nextEggs = current.eggs.map((egg, idx) => {
        if (egg.status === 'hatched') return egg;

        const nextDev = egg.developmentDays + deltaDays;
        const nextHealth = Math.max(40, Math.min(100, egg.health + (tempFactor + humFactor) * deltaHours));
        let nextTurnsToday = dayChanged ? 0 : egg.turnsToday;
        let nextTurnTick = egg.turnAnimTick;
        if (didAutoTurn) {
          nextTurnsToday += 1;
          nextTurnTick += 1;
        }

        let nextStatus: EggEntity['status'] = egg.status;
        let nextHatchProgress = egg.hatchProgress;
        let nextHatchedDay = egg.hatchedDay;

        // Realistic staggered hatching stages around Days 19.3–21.4
        const pipThreshold = 19.2 + idx * 0.14;
        const extPipThreshold = 20.15 + idx * 0.15;
        const zipThreshold = 20.55 + idx * 0.16;

        if (nextDev >= pipThreshold && egg.status === 'incubating') {
          nextStatus = 'internal_pip';
          nextLogs.unshift(makeLog(nextDay, nextTime.hour, `${egg.label} internally pipped into the air cell!`, 'info'));
        }
        if (nextDev >= extPipThreshold && (egg.status === 'incubating' || egg.status === 'internal_pip')) {
          nextStatus = 'external_pip';
          nextHatchProgress = Math.max(nextHatchProgress, 18);
          nextLogs.unshift(makeLog(nextDay, nextTime.hour, `${egg.label} cracked its first tiny pip hole!`, 'milestone'));
        }
        if (nextDev >= zipThreshold) {
          nextStatus = 'hatching';
          nextHatchProgress = Math.min(100, nextHatchProgress + deltaHours * 9.5);
        }
        if (nextHatchProgress >= 100) {
          nextStatus = 'hatched';
          nextHatchedDay = nextDay;
          didHatchAny = true;
          hatchedSample = { name: egg.chickName, breedId: egg.breedId };
          const breed = BREEDS[egg.breedId];
          nextLogs.unshift(
            makeLog(nextDay, nextTime.hour, `${egg.chickName} (${breed.name}) hatched and joined the flock!`, 'hatch')
          );

          // Add adorable chick to Sunny Paddock flock
          const spotX = 20 + ((nextFlock.length * 14 + idx * 7) % 58);
          const spotY = 58 + ((nextFlock.length * 13 + idx * 9) % 27);
          nextFlock.push({
            id: `${egg.id}-chick`,
            name: egg.chickName,
            breedId: egg.breedId,
            hatchedAtLabel: `Day ${nextDay}`,
            clutchNumber: current.clutchNumber,
            favoriteTreat: breed.favoriteTreat,
            temperament: breed.temperament,
            pets: 0,
            snacks: 0,
            x: spotX,
            y: spotY,
            facing: nextFlock.length % 2 === 0 ? 1 : -1,
          });
        }

        return {
          ...egg,
          developmentDays: nextDev,
          health: nextHealth,
          turnsToday: nextTurnsToday,
          turnAnimTick: nextTurnTick,
          status: nextStatus,
          hatchProgress: nextHatchProgress,
          hatchedDay: nextHatchedDay,
        };
      });

      if (didHatchAny && hatchedSample) {
        const sample = hatchedSample as { name: string; breedId: EggEntity['breedId'] };
        window.setTimeout(() => {
          playHatchChime(current.soundEnabled);
          showHatchToast(sample.name, sample.breedId);
        }, 0);
      } else if (didMilestone) {
        window.setTimeout(() => playMilestoneChime(current.soundEnabled), 0);
      }

      return {
        ...current,
        elapsedHours: nextElapsed,
        environment: {
          ...current.environment,
          isLockdown,
        },
        eggs: nextEggs,
        flock: nextFlock,
        logs: nextLogs.slice(0, 60),
        unlockedMilestones: nextMilestones,
        lastTurnHour: nextLastTurn,
        totalTurns: nextTotalTurns,
      };
    },
    [showHatchToast]
  );

  // Real-time simulation tick loop
  useEffect(() => {
    if (!state.isRunning) return;
    const interval = window.setInterval(() => {
      setState((prev) => {
        if (!prev.isRunning) return prev;
        // At 1x speed, ~1 sim hour passes every 4 seconds; 12x zips smoothly through a day in ~8s
        const hoursPerTick = prev.speed * 0.085;
        return advanceSimulation(hoursPerTick, prev);
      });
    }, 250);
    return () => window.clearInterval(interval);
  }, [state.isRunning, advanceSimulation]);

  // Gentle autonomous chick wandering in the Sunny Paddock
  useEffect(() => {
    if (activeView !== 'flock' || state.flock.length === 0) return;
    const timer = window.setInterval(() => {
      setState((prev) => ({
        ...prev,
        flock: prev.flock.map((chick) => {
          if (Math.random() > 0.45) return chick;
          const dx = (Math.random() - 0.5) * 9;
          const dy = (Math.random() - 0.5) * 5;
          const nextX = Math.max(14, Math.min(82, chick.x + dx));
          const nextY = Math.max(54, Math.min(88, chick.y + dy));
          return {
            ...chick,
            x: nextX,
            y: nextY,
            facing: dx >= 0 ? 1 : -1,
          };
        }),
      }));
    }, 2600);
    return () => window.clearInterval(timer);
  }, [activeView, state.flock.length]);

  // Handlers
  const handleToggleRun = () => setState((prev) => ({ ...prev, isRunning: !prev.isRunning }));
  const handleSetSpeed = (speed: SimSpeed) => setState((prev) => ({ ...prev, speed, isRunning: true }));
  const handleToggleSound = () => setState((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }));

  const handleStepDay = () => {
    playMilestoneChime(state.soundEnabled);
    setState((prev) => advanceSimulation(24, prev));
  };

  const handleJumpToDay = (targetDay: number) => {
    const safeDay = Math.max(1, Math.min(21, targetDay));
    playMilestoneChime(state.soundEnabled);
    setState((prev) => {
      const targetHours = (safeDay - 1) * 24 + 8;
      const isLockdown = safeDay >= LOCKDOWN_START_DAY;
      const stage = getStageForDay(safeDay);
      const nextMilestones = prev.unlockedMilestones.includes(stage.id)
        ? prev.unlockedMilestones
        : [...prev.unlockedMilestones, stage.id];

      const nextEggs = prev.eggs.map((egg, idx) => {
        if (egg.status === 'hatched') return egg;
        const dev = Math.max(0, safeDay - 1 + idx * 0.04);
        let status: EggEntity['status'] = 'incubating';
        let hatchProgress = egg.hatchProgress;
        if (safeDay >= 21) {
          status = idx < 3 ? 'hatching' : 'external_pip';
          hatchProgress = idx < 3 ? 62 : 24;
        } else if (safeDay >= 19) {
          status = 'internal_pip';
          hatchProgress = 0;
        }
        return {
          ...egg,
          developmentDays: dev,
          status,
          hatchProgress,
        };
      });

      return {
        ...prev,
        elapsedHours: targetHours,
        environment: {
          ...prev.environment,
          isLockdown,
          humidityPct: isLockdown && prev.environment.humidityPct < 65 ? 68 : prev.environment.humidityPct,
        },
        eggs: nextEggs,
        unlockedMilestones: nextMilestones,
        lastTurnHour: targetHours,
        logs: [
          makeLog(safeDay, 8, `Jumped to Day ${safeDay} (${stage.title}) to observe the clutch.`, 'info'),
          ...prev.logs,
        ].slice(0, 60),
      };
    });
    setActiveView('farm');
  };

  const handleTurnEggs = () => {
    playEggTurn(state.soundEnabled);
    setState((prev) => {
      if (prev.environment.isLockdown) return prev;
      const { day, hour } = formatSimTime(prev.elapsedHours);
      return {
        ...prev,
        lastTurnHour: prev.elapsedHours,
        totalTurns: prev.totalTurns + 1,
        eggs: prev.eggs.map((egg) =>
          egg.status === 'hatched'
            ? egg
            : {
                ...egg,
                turnsToday: egg.turnsToday + 1,
                turnAnimTick: egg.turnAnimTick + 1,
                restAngle: -egg.restAngle,
              }
        ),
        logs: [makeLog(day, hour, 'Gently turned every egg in the nest.', 'action'), ...prev.logs].slice(0, 60),
      };
    });
  };

  const handleTapEggAction = (eggId: string) => {
    setState((prev) => {
      const target = prev.eggs.find((e) => e.id === eggId);
      if (!target) return prev;

      if (target.status === 'hatched') {
        playChickPeep(prev.soundEnabled, target.slotIndex * 0.15);
        return prev;
      }

      if (target.status !== 'external_pip' && target.status !== 'hatching') {
        return prev;
      }

      playShellCrack(prev.soundEnabled);
      const { day, hour } = formatSimTime(prev.elapsedHours);
      const nextProgress = Math.min(100, target.hatchProgress + 34);
      const completed = nextProgress >= 100;
      const breed = BREEDS[target.breedId];
      const nextFlock = [...prev.flock];
      const nextLogs = [...prev.logs];

      if (completed) {
        const spotX = 20 + ((nextFlock.length * 14 + target.slotIndex * 7) % 58);
        const spotY = 58 + ((nextFlock.length * 13 + target.slotIndex * 9) % 27);
        nextFlock.push({
          id: `${target.id}-chick`,
          name: target.chickName,
          breedId: target.breedId,
          hatchedAtLabel: `Day ${day}`,
          clutchNumber: prev.clutchNumber,
          favoriteTreat: breed.favoriteTreat,
          temperament: breed.temperament,
          pets: 0,
          snacks: 0,
          x: spotX,
          y: spotY,
          facing: nextFlock.length % 2 === 0 ? 1 : -1,
        });
        nextLogs.unshift(makeLog(day, hour, `${target.chickName} (${breed.name}) hatched with your help!`, 'hatch'));
        window.setTimeout(() => {
          playHatchChime(prev.soundEnabled);
          showHatchToast(target.chickName, target.breedId);
        }, 120);
      } else {
        playChickPeep(prev.soundEnabled, target.slotIndex * 0.12);
      }

      return {
        ...prev,
        eggs: prev.eggs.map((e) =>
          e.id === eggId
            ? {
                ...e,
                status: completed ? 'hatched' : 'hatching',
                hatchProgress: nextProgress,
                hatchedDay: completed ? day : e.hatchedDay,
              }
            : e
        ),
        flock: nextFlock,
        logs: nextLogs.slice(0, 60),
      };
    });
  };

  const handleCandleEgg = (eggId: string) => {
    setState((prev) => ({
      ...prev,
      selectedEggId: eggId,
      eggs: prev.eggs.map((e) => (e.id === eggId ? { ...e, candledAtDay: formatSimTime(prev.elapsedHours).day } : e)),
    }));
  };

  const handleNewClutch = () => {
    playHenCluck(state.soundEnabled);
    setState((prev) => createFreshState(prev.flock, prev.clutchNumber + 1));
    setActiveView('farm');
  };

  const handlePetChick = (chickId: string) => {
    playChickPeep(state.soundEnabled, Math.random() * 0.8);
    setState((prev) => ({
      ...prev,
      flock: prev.flock.map((c) => (c.id === chickId ? { ...c, pets: c.pets + 1 } : c)),
    }));
  };

  const handleFeedChick = (chickId: string) => {
    playChickPeep(state.soundEnabled, 0.7);
    setState((prev) => ({
      ...prev,
      flock: prev.flock.map((c) => (c.id === chickId ? { ...c, snacks: c.snacks + 1 } : c)),
    }));
  };

  const handleRenameChick = (chickId: string, newName: string) => {
    setState((prev) => ({
      ...prev,
      flock: prev.flock.map((c) => (c.id === chickId ? { ...c, name: newName } : c)),
    }));
  };

  const navItems: { id: ActiveView; label: string }[] = [
    { id: 'farm', label: 'Farm' },
    { id: 'candler', label: 'Candler' },
    { id: 'journal', label: 'Journal' },
    { id: 'flock', label: state.flock.length > 0 ? `Flock (${state.flock.length})` : 'Flock' },
  ];

  return (
    <div className="min-h-screen bg-[#FCF8F0] text-[#2D1F14] flex flex-col">
      {/* Clean 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 bg-[#FCF8F0]/95 backdrop-blur-sm border-b border-[#E8DBC5]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text wordmark */}
          <button
            type="button"
            onClick={() => setActiveView('farm')}
            className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#2D1F14] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Cluckhaven
          </button>

          {/* Zone 2: 4 clean single-line navigation links */}
          <nav className="hidden sm:flex items-center gap-6" aria-label="Primary navigation">
            {navItems.map((item) => {
              const active = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveView(item.id)}
                  className={`py-1 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'border-[#C84B31] text-[#2D1F14]'
                      : 'border-transparent text-[#634E3D] hover:text-[#2D1F14]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <button
            type="button"
            onClick={handleNewClutch}
            className="px-4 py-2 rounded-lg bg-[#C84B31] hover:bg-[#A53821] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            New Clutch
          </button>
        </div>

        {/* Mobile compact nav row */}
        <nav className="sm:hidden flex items-center justify-around border-t border-[#EFE5D5] px-2 h-11" aria-label="Mobile navigation">
          {navItems.map((item) => {
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveView(item.id)}
                className={`px-3 py-1.5 text-xs font-semibold border-b-2 whitespace-nowrap shrink-0 cursor-pointer ${
                  active ? 'border-[#C84B31] text-[#2D1F14]' : 'border-transparent text-[#634E3D]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Non-blocking Celebratory Hatch Toast */}
      {hatchToast && (
        <div className="fixed bottom-5 right-5 z-50 max-w-xs rounded-2xl bg-[#FFFDF8] border-2 border-[#2D1F14] shadow-xl p-3.5 flex items-center gap-3">
          <div className="shrink-0">
            <CartoonChickSvg breed={BREEDS[hatchToast.breedId]} size={50} hopping />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-[#2D1F14] truncate">{hatchToast.chickName} hatched!</p>
            <p className="text-xs text-[#634E3D]">
              {BREEDS[hatchToast.breedId].name} ·{' '}
              <button
                type="button"
                onClick={() => {
                  setActiveView('flock');
                  setHatchToast(null);
                }}
                className="font-semibold text-[#C84B31] hover:underline cursor-pointer"
              >
                Visit Flock
              </button>
            </p>
          </div>
          <button
            type="button"
            onClick={() => setHatchToast(null)}
            className="p-1 text-[#8C7561] hover:text-[#2D1F14] cursor-pointer"
            aria-label="Dismiss notification"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 max-w-[1380px] w-full mx-auto px-4 sm:px-6 py-6">
        {activeView === 'farm' && (
          <FarmStageView
            simDay={simDay}
            simHour={simHour}
            simClock={simClock}
            isRunning={state.isRunning}
            speed={state.speed}
            soundEnabled={state.soundEnabled}
            environment={state.environment}
            evaluation={evaluation}
            eggs={state.eggs}
            selectedEggId={state.selectedEggId}
            totalTurns={state.totalTurns}
            onToggleRun={handleToggleRun}
            onSetSpeed={handleSetSpeed}
            onStepDay={handleStepDay}
            onJumpToDay={handleJumpToDay}
            onToggleSound={handleToggleSound}
            onChangeTemp={(temperatureF) =>
              setState((prev) => ({
                ...prev,
                environment: { ...prev.environment, temperatureF },
              }))
            }
            onChangeHumidity={(humidityPct) =>
              setState((prev) => ({
                ...prev,
                environment: { ...prev.environment, humidityPct },
              }))
            }
            onToggleAutoTurn={() =>
              setState((prev) => ({
                ...prev,
                environment: { ...prev.environment, autoTurn: !prev.environment.autoTurn },
              }))
            }
            onTurnEggs={handleTurnEggs}
            onSelectEgg={(eggId) => setState((prev) => ({ ...prev, selectedEggId: eggId }))}
            onOpenCandler={(eggId) => {
              handleCandleEgg(eggId);
              setActiveView('candler');
            }}
            onTapEggAction={handleTapEggAction}
            onHenClick={() => playHenCluck(state.soundEnabled)}
            onRoosterClick={() => playRoosterCrow(state.soundEnabled)}
          />
        )}

        {activeView === 'candler' && (
          <CandlerView
            eggs={state.eggs}
            selectedEggId={state.selectedEggId}
            simDay={simDay}
            onSelectEgg={(eggId) => setState((prev) => ({ ...prev, selectedEggId: eggId }))}
            onCandleEgg={handleCandleEgg}
            onBackToFarm={() => setActiveView('farm')}
          />
        )}

        {activeView === 'journal' && (
          <JournalView
            simDay={simDay}
            unlockedMilestones={state.unlockedMilestones}
            logs={state.logs}
            onJumpToDay={handleJumpToDay}
          />
        )}

        {activeView === 'flock' && (
          <FlockView
            flock={state.flock}
            onPetChick={handlePetChick}
            onFeedChick={handleFeedChick}
            onRenameChick={handleRenameChick}
            onRoosterClick={() => playRoosterCrow(state.soundEnabled)}
            onGoToFarm={() => setActiveView('farm')}
            onJumpToHatch={() => handleJumpToDay(21)}
          />
        )}
      </main>

      {/* Quiet Storybook Footer */}
      <footer className="border-t border-[#E8DBC5] mt-8 pb-[env(safe-area-inset-bottom)]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#634E3D]">
          <span>Cluckhaven · Clutch #{state.clutchNumber}</span>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline">21-day poultry incubation guide saved locally on your device</span>
            <PWAInstallButton />
          </div>
        </div>
      </footer>

      <OfflineIndicator />
    </div>
  );
}
