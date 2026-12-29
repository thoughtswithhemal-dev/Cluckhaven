import React, { useState } from 'react';
import { Cookie, Heart, Pencil, Check } from 'lucide-react';
import { BREEDS } from '../data/incubationData';
import { HatchedChick } from '../types/farm';
import { CartoonChickSvg, FarmerSvg, RoosterSvg } from './CartoonCharacters';

const PADDOCK_BG = '/src/assets/images/farm_paddock_flock_bg_1798543364733.jpg';

interface FlockViewProps {
  flock: HatchedChick[];
  onPetChick: (chickId: string) => void;
  onFeedChick: (chickId: string) => void;
  onRenameChick: (chickId: string, newName: string) => void;
  onRoosterClick: () => void;
  onGoToFarm: () => void;
  onJumpToHatch: () => void;
}

export const FlockView: React.FC<FlockViewProps> = ({
  flock,
  onPetChick,
  onFeedChick,
  onRenameChick,
  onRoosterClick,
  onGoToFarm,
  onJumpToHatch,
}) => {
  const [burstMap, setBurstMap] = useState<Record<string, 'heart' | 'treat'>>({});
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftName, setDraftName] = useState('');
  const [roosterCrow, setRoosterCrow] = useState(false);

  const triggerBurst = (id: string, kind: 'heart' | 'treat') => {
    setBurstMap((prev) => ({ ...prev, [id]: kind }));
    window.setTimeout(() => {
      setBurstMap((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
    }, 850);
  };

  const startEdit = (chick: HatchedChick) => {
    setEditingId(chick.id);
    setDraftName(chick.name);
  };

  const saveEdit = (chickId: string) => {
    const cleaned = draftName.trim().slice(0, 18);
    if (cleaned) {
      onRenameChick(chickId, cleaned);
    }
    setEditingId(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 className="text-2xl font-bold text-[#2D1F14]">Sunny Paddock Flock</h2>
          <p className="text-sm text-[#634E3D]">
            Tap any chick to pet it or toss a handful of favorite treats.
          </p>
        </div>
        <span className="text-xs font-mono text-[#634E3D] tabular-nums">
          {flock.length} {flock.length === 1 ? 'chick' : 'chicks'} hatched
        </span>
      </div>

      {/* Live Cartoon Orchard Paddock */}
      <div className="relative w-full aspect-[16/9] max-h-[500px] rounded-2xl overflow-hidden border-2 border-[#D4C1A1] bg-[#E8DBC5] shadow-sm">
        <img
          src={PADDOCK_BG}
          alt="Sunny fenced chicken paddock with apple trees and tiny red coop"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover select-none"
        />

        {/* Rooster Pip by the coop door */}
        <button
          type="button"
          onClick={() => {
            setRoosterCrow(true);
            onRoosterClick();
            window.setTimeout(() => setRoosterCrow(false), 620);
          }}
          className="absolute right-[13%] bottom-[24%] w-[11%] min-w-[64px] cursor-pointer transition-transform hover:scale-105 focus-visible:outline-none z-10"
          title="Pip the Rooster"
        >
          <RoosterSvg crowing={roosterCrow} className="w-full h-auto drop-shadow-md" />
        </button>

        {/* Empty State directly in paddock if no chicks hatched yet */}
        {flock.length === 0 ? (
          <div className="absolute inset-0 flex items-center justify-center p-4 bg-[#2D1F14]/25">
            <div className="max-w-sm w-full rounded-2xl bg-[#FFFDF8]/96 border-2 border-[#2D1F14] p-6 text-center shadow-lg space-y-3">
              <div className="w-20 mx-auto">
                <FarmerSvg mood="happy" className="w-full h-auto" />
              </div>
              <h3 className="text-xl font-bold text-[#2D1F14]">The paddock is waiting!</h3>
              <p className="text-sm text-[#4F3E30]">
                Once your eggs reach Day 21 and hatch in the coop, every fuzzy chick moves right out here to play.
              </p>
              <div className="flex items-center justify-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={onGoToFarm}
                  className="px-4 py-2 rounded-lg border border-[#D4C1A1] bg-[#FCF8F0] hover:bg-[#EFE5D5] text-xs font-semibold text-[#2D1F14] cursor-pointer"
                >
                  Back to Coop
                </button>
                <button
                  type="button"
                  onClick={onJumpToHatch}
                  className="px-4 py-2 rounded-lg bg-[#C84B31] hover:bg-[#A53821] text-white text-xs font-semibold cursor-pointer"
                >
                  Jump to Hatch Day
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Hatched chicks scattered across the grassy paddock */
          flock.map((chick) => {
            const breed = BREEDS[chick.breedId];
            const burst = burstMap[chick.id];
            return (
              <button
                key={chick.id}
                type="button"
                onClick={() => {
                  onPetChick(chick.id);
                  triggerBurst(chick.id, 'heart');
                }}
                style={{
                  left: `${chick.x}%`,
                  top: `${chick.y}%`,
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer focus-visible:outline-none z-20"
                title={`Pet ${chick.name}`}
              >
                <CartoonChickSvg
                  breed={breed}
                  size={74}
                  facing={chick.facing}
                  hopping={Boolean(burst)}
                  className="drop-shadow-md transition-transform group-hover:scale-110"
                />
                <span className="mt-0.5 inline-block px-2 py-0.5 rounded bg-[#FFFDF8]/92 border border-[#D4C1A1] text-[11px] font-semibold text-[#2D1F14] shadow-sm whitespace-nowrap">
                  {chick.name}
                </span>
                {burst && (
                  <span className="absolute -top-6 left-1/2 -translate-x-1/2 anim-float-up pointer-events-none">
                    {burst === 'heart' ? (
                      <Heart className="w-6 h-6 text-[#C84B31] fill-[#C84B31]" />
                    ) : (
                      <Cookie className="w-6 h-6 text-[#D98E14] fill-[#F5C55B]" />
                    )}
                  </span>
                )}
              </button>
            );
          })
        )}
      </div>

      {/* Flock Roster Cards */}
      {flock.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {flock.map((chick) => {
            const breed = BREEDS[chick.breedId];
            const isEditing = editingId === chick.id;
            return (
              <article
                key={chick.id}
                className="rounded-xl bg-[#FFFDF8] border border-[#E8DBC5] p-4 flex items-center gap-4"
              >
                <div className="shrink-0">
                  <CartoonChickSvg breed={breed} size={62} hopping={Boolean(burstMap[chick.id])} />
                </div>

                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex items-center gap-1.5">
                    {isEditing ? (
                      <div className="flex items-center gap-1 w-full">
                        <input
                          type="text"
                          value={draftName}
                          onChange={(e) => setDraftName(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') saveEdit(chick.id);
                          }}
                          className="flex-1 min-w-0 px-2 py-1 text-sm rounded border border-[#D4C1A1] bg-white text-[#2D1F14]"
                          autoFocus
                        />
                        <button
                          type="button"
                          onClick={() => saveEdit(chick.id)}
                          className="p-1.5 rounded bg-[#3D7A4F] text-white cursor-pointer"
                          aria-label="Save name"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <>
                        <h3 className="text-base font-bold text-[#2D1F14] truncate">{chick.name}</h3>
                        <button
                          type="button"
                          onClick={() => startEdit(chick)}
                          className="p-1 text-[#8A7562] hover:text-[#2D1F14] cursor-pointer"
                          aria-label={`Rename ${chick.name}`}
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                      </>
                    )}
                  </div>

                  <p className="text-xs text-[#634E3D] truncate">
                    {breed.name} · Clutch {chick.clutchNumber}
                  </p>
                  <p className="text-xs text-[#634E3D] tabular-nums">
                    {chick.favoriteTreat} · {chick.pets} pets · {chick.snacks} treats
                  </p>

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        onPetChick(chick.id);
                        triggerBurst(chick.id, 'heart');
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[#E8DBC5] bg-[#FCF8F0] hover:bg-[#F3EADB] text-xs font-medium text-[#2D1F14] cursor-pointer"
                    >
                      <Heart className="w-3 h-3 text-[#C84B31]" />
                      Pet
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onFeedChick(chick.id);
                        triggerBurst(chick.id, 'treat');
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[#E8DBC5] bg-[#FCF8F0] hover:bg-[#F3EADB] text-xs font-medium text-[#2D1F14] cursor-pointer"
                    >
                      <Cookie className="w-3 h-3 text-[#D98E14]" />
                      Treat
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
