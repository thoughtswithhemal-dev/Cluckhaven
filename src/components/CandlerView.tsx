import React, { useState } from 'react';
import { Eye, EyeOff, RotateCcw } from 'lucide-react';
import { BREEDS, getStageForDay } from '../data/incubationData';
import { EggEntity } from '../types/farm';
import { CartoonChickSvg, CartoonEggSvg } from './CartoonCharacters';
import { EmbryoCandlerArt } from './EmbryoCandlerArt';

interface CandlerViewProps {
  eggs: EggEntity[];
  selectedEggId: string;
  simDay: number;
  onSelectEgg: (eggId: string) => void;
  onCandleEgg: (eggId: string) => void;
  onBackToFarm: () => void;
}

export const CandlerView: React.FC<CandlerViewProps> = ({
  eggs,
  selectedEggId,
  simDay,
  onSelectEgg,
  onCandleEgg,
  onBackToFarm,
}) => {
  const [showLabels, setShowLabels] = useState(true);
  const [previewDay, setPreviewDay] = useState<number | null>(null);

  const selectedEgg = eggs.find((e) => e.id === selectedEggId) ?? eggs[0];
  const breed = BREEDS[selectedEgg.breedId];
  const effectiveDay = previewDay ?? Math.max(1, Math.min(21, Math.floor(simDay)));
  const stage = getStageForDay(effectiveDay);

  const handlePickEgg = (eggId: string) => {
    onSelectEgg(eggId);
    onCandleEgg(eggId);
    setPreviewDay(null);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Darkroom Candler Stage */}
        <section className="lg:col-span-7 rounded-2xl bg-[#1F1611] border-2 border-[#3C2B21] p-6 flex flex-col items-center justify-between min-h-[430px] relative overflow-hidden">
          <div className="w-full flex items-center justify-between gap-3 z-10">
            <div>
              <p className="text-xs font-medium text-[#D4B895]">
                {previewDay !== null ? `Preview mode · Day ${previewDay}` : `Live inspection · Day ${simDay}`}
              </p>
              <h2 className="text-xl font-bold text-[#FFF8EB]">
                {selectedEgg.label} · {breed.name}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setShowLabels((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#35261D] hover:bg-[#493428] border border-[#5B4131] text-xs font-medium text-[#FFF2D8] transition-colors whitespace-nowrap cursor-pointer"
            >
              {showLabels ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              {showLabels ? 'Hide Labels' : 'Show Labels'}
            </button>
          </div>

          <div className="w-full flex-1 flex items-center justify-center py-4 z-10">
            {selectedEgg.status === 'hatched' && previewDay === null ? (
              <div className="text-center space-y-3 py-6">
                <div className="flex justify-center">
                  <CartoonChickSvg breed={breed} size={130} hopping />
                </div>
                <p className="text-lg font-bold text-[#FFF8EB]">{selectedEgg.chickName} already hatched!</p>
                <p className="text-sm text-[#D4B895] max-w-sm mx-auto">
                  Drag the day scrubber below to revisit how {selectedEgg.chickName} grew inside the shell from Day 1 to Day 21.
                </p>
              </div>
            ) : (
              <EmbryoCandlerArt
                day={effectiveDay}
                health={selectedEgg.health}
                showLabels={showLabels}
                isHatching={selectedEgg.status === 'hatching'}
              />
            )}
          </div>

          {/* Day Scrubber */}
          <div className="w-full max-w-md space-y-2 z-10 pt-2 border-t border-[#3B2A20]">
            <div className="flex items-center justify-between text-xs text-[#E4CBA9]">
              <label htmlFor="candler-day-slider" className="font-medium">
                Peek at any day (1–21)
              </label>
              <div className="flex items-center gap-2">
                <span className="font-mono font-semibold text-[#FFF8EB] tabular-nums">Day {effectiveDay}</span>
                {previewDay !== null && (
                  <button
                    type="button"
                    onClick={() => setPreviewDay(null)}
                    className="inline-flex items-center gap-1 text-[#F2B84B] hover:underline font-medium cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Live
                  </button>
                )}
              </div>
            </div>
            <input
              id="candler-day-slider"
              type="range"
              min={1}
              max={21}
              step={1}
              value={effectiveDay}
              onChange={(e) => setPreviewDay(parseInt(e.target.value, 10))}
              className="farm-slider"
              style={{
                background: 'linear-gradient(90deg, #D98E14 0%, #E06D2B 55%, #C84B31 100%)',
              }}
            />
          </div>
        </section>

        {/* Inspection Notes Panel */}
        <aside className="lg:col-span-5 rounded-2xl bg-[#FFFDF8] border border-[#E8DBC5] p-6 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div className="pb-4 border-b border-[#EFE5D5]">
              <p className="text-xs font-medium text-[#634E3D] tabular-nums">
                Stage {stage.stageNumber} · Days {stage.dayStart}–{stage.dayEnd}
              </p>
              <h3 className="text-2xl font-bold text-[#2D1F14] mt-0.5">{stage.title}</h3>
            </div>

            <div className="grid grid-cols-3 gap-3 py-3 border-b border-[#EFE5D5]">
              <div>
                <p className="text-[11px] text-[#634E3D]">Air cell</p>
                <p className="text-base font-mono font-semibold text-[#2D1F14] tabular-nums">
                  {stage.airCellPercent}%
                </p>
              </div>
              <div>
                <p className="text-[11px] text-[#634E3D]">Embryo size</p>
                <p className="text-sm font-semibold text-[#2D1F14] leading-tight mt-0.5">{stage.eggSizeNote}</p>
              </div>
              <div>
                <p className="text-[11px] text-[#634E3D]">Vitality</p>
                <p className="text-base font-mono font-semibold text-[#3D7A4F] tabular-nums">
                  {Math.round(selectedEgg.health)}%
                </p>
              </div>
            </div>

            <div className="space-y-3 text-sm leading-relaxed text-[#4A392C]">
              <div>
                <p className="text-xs font-semibold text-[#2D1F14] mb-1">What you see under the lamp</p>
                <p>{stage.whatYouSee}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#2D1F14] mb-1">Growing inside</p>
                <p>{stage.summary}</p>
              </div>
              <div className="rounded-xl bg-[#F7F1E5] p-3.5 text-xs">
                <span className="font-semibold text-[#2D1F14]">Barnaby’s tip: </span>
                {stage.farmTip}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onBackToFarm}
            className="w-full py-2.5 px-4 rounded-lg bg-[#2D1F14] hover:bg-[#463122] text-[#FFFDF8] text-sm font-semibold transition-colors cursor-pointer"
          >
            Back to Farm Nest
          </button>
        </aside>
      </div>

      {/* Clutch Egg Tray */}
      <section className="rounded-2xl bg-[#FFFDF8] border border-[#E8DBC5] p-4">
        <p className="text-xs font-semibold text-[#634E3D] mb-3">Choose an egg from the nest to inspect</p>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {eggs.map((egg) => {
            const eggBreed = BREEDS[egg.breedId];
            const active = egg.id === selectedEgg.id;
            return (
              <button
                key={egg.id}
                type="button"
                onClick={() => handlePickEgg(egg.id)}
                className={`flex flex-col items-center p-3 rounded-xl border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#FDF3DF] border-[#D98E14]'
                    : 'bg-[#FCF8F0] border-[#E8DBC5] hover:bg-[#F5EEE2]'
                }`}
              >
                <div className="w-11 h-12 flex items-center justify-center">
                  {egg.status === 'hatched' ? (
                    <CartoonChickSvg breed={eggBreed} size={46} />
                  ) : (
                    <CartoonEggSvg
                      breed={eggBreed}
                      status={egg.status}
                      hatchProgress={egg.hatchProgress}
                      selected={active}
                      className="w-10 h-12"
                    />
                  )}
                </div>
                <span className="text-xs font-semibold text-[#2D1F14] mt-1">
                  {egg.status === 'hatched' ? egg.chickName : egg.label}
                </span>
                <span className="text-[11px] text-[#634E3D] truncate max-w-full">
                  {egg.status === 'hatched' ? 'Hatched' : eggBreed.name.split(' ')[0]}
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
