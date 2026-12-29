import React from 'react';
import { INCUBATION_STAGES } from '../data/incubationData';
import { LogEntry } from '../types/farm';
import { EmbryoCandlerArt } from './EmbryoCandlerArt';

interface JournalViewProps {
  simDay: number;
  unlockedMilestones: string[];
  logs: LogEntry[];
  onJumpToDay: (day: number) => void;
}

export const JournalView: React.FC<JournalViewProps> = ({
  simDay,
  unlockedMilestones,
  logs,
  onJumpToDay,
}) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 className="text-2xl font-bold text-[#2D1F14]">Growth Journal</h2>
          <p className="text-sm text-[#634E3D]">
            Six milestones from a tiny warm yolk spark to hatch day.
          </p>
        </div>
        <span className="text-xs font-mono text-[#634E3D] tabular-nums">
          {unlockedMilestones.length} / {INCUBATION_STAGES.length} chapters reached
        </span>
      </div>

      {/* 6 Illustrated Stage Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {INCUBATION_STAGES.map((stage) => {
          const unlocked = unlockedMilestones.includes(stage.id) || simDay >= stage.dayStart;
          const midDay = Math.round((stage.dayStart + Math.min(21, stage.dayEnd)) / 2);

          return (
            <article
              key={stage.id}
              className={`rounded-2xl border overflow-hidden flex flex-col justify-between transition-colors ${
                unlocked
                  ? 'bg-[#FFFDF8] border-[#E8DBC5]'
                  : 'bg-[#F6F0E4] border-[#E8DBC5] opacity-85'
              }`}
            >
              <div>
                <div className="relative h-44 bg-[#221712] flex items-center justify-center p-2">
                  <div className={`w-36 h-40 ${unlocked ? '' : 'grayscale opacity-50'}`}>
                    <EmbryoCandlerArt day={midDay} health={95} showLabels={false} />
                  </div>
                  <div className="absolute top-3 left-3 text-[11px] font-mono font-medium text-[#FFF2D8] tabular-nums">
                    Days {stage.dayStart}–{Math.min(21, stage.dayEnd)}
                  </div>
                  <div className="absolute top-3 right-3 text-[11px] font-semibold text-[#F7C663]">
                    {unlocked ? 'Observed' : 'Upcoming'}
                  </div>
                </div>

                <div className="p-5 space-y-2.5">
                  <div>
                    <p className="text-xs text-[#634E3D] tabular-nums">
                      0{stage.stageNumber}. {stage.eggSizeNote}
                    </p>
                    <h3 className="text-lg font-bold text-[#2D1F14] mt-0.5">{stage.title}</h3>
                  </div>
                  <p className="text-sm leading-relaxed text-[#4F3E30]">{stage.summary}</p>
                  <p className="text-xs leading-relaxed text-[#634E3D] pt-1 border-t border-[#EFE5D5]">
                    <span className="font-semibold text-[#2D1F14]">Tip: </span>
                    {stage.farmTip}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-4">
                <button
                  type="button"
                  onClick={() => onJumpToDay(stage.dayStart)}
                  className="w-full py-2 px-3 rounded-lg border border-[#D4C1A1] bg-[#FCF8F0] hover:bg-[#EFE5D5] text-xs font-semibold text-[#2D1F14] transition-colors cursor-pointer"
                >
                  Jump to Day {stage.dayStart}
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Farm Logbook */}
      <section className="rounded-2xl bg-[#FFFDF8] border border-[#E8DBC5] p-5">
        <h3 className="text-lg font-bold text-[#2D1F14] mb-3">Farm Logbook</h3>
        {logs.length === 0 ? (
          <p className="text-sm text-[#634E3D]">Your incubation events will appear here as time passes.</p>
        ) : (
          <ul className="divide-y divide-[#EFE5D5] max-h-72 overflow-y-auto">
            {logs.slice(0, 24).map((entry) => (
              <li key={entry.id} className="py-2.5 flex items-baseline gap-4 text-sm">
                <span className="font-mono text-xs text-[#634E3D] tabular-nums shrink-0 w-24">
                  Day {entry.day} · {String(entry.hour).padStart(2, '0')}:00
                </span>
                <span
                  className={`flex-1 ${
                    entry.kind === 'hatch'
                      ? 'font-semibold text-[#3D7A4F]'
                      : entry.kind === 'warning'
                        ? 'font-medium text-[#B53420]'
                        : entry.kind === 'milestone'
                          ? 'font-semibold text-[#2D1F14]'
                          : 'text-[#4F3E30]'
                  }`}
                >
                  {entry.message}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
};
