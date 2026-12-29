import React from 'react';
import { getStageForDay } from '../data/incubationData';

interface EmbryoCandlerArtProps {
  day: number;
  health: number;
  showLabels?: boolean;
  isHatching?: boolean;
}

export const EmbryoCandlerArt: React.FC<EmbryoCandlerArtProps> = ({
  day,
  health,
  showLabels = true,
  isHatching = false,
}) => {
  const stage = getStageForDay(day);
  const clampedDay = Math.max(1, Math.min(21, Math.floor(day)));
  const isHealthy = health >= 65;

  // Air cell expands gently from top blunt end across 21 days
  const airCellLineY = 58 + Math.min(21, clampedDay) * 2.1;

  return (
    <svg
      viewBox="0 0 320 340"
      className="w-full h-full max-w-[340px] mx-auto select-none"
      role="img"
      aria-label={`Candled egg cross section on day ${clampedDay}: ${stage.title}`}
    >
      <defs>
        <radialGradient id="eggGlow" cx="48%" cy="46%" r="58%">
          <stop offset="0%" stopColor={isHealthy ? '#FFE79A' : '#E8C58E'} />
          <stop offset="50%" stopColor={isHealthy ? '#F5A542' : '#C68247'} />
          <stop offset="86%" stopColor="#B84B1D" />
          <stop offset="100%" stopColor="#6E260C" />
        </radialGradient>

        <radialGradient id="airCellGlow" cx="50%" cy="25%" r="60%">
          <stop offset="0%" stopColor="#FFFCE8" />
          <stop offset="100%" stopColor="#FCD87C" />
        </radialGradient>

        <radialGradient id="lampHalo" cx="50%" cy="55%" r="52%">
          <stop offset="0%" stopColor="#FFBC52" stopOpacity="0.48" />
          <stop offset="60%" stopColor="#D97324" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>

        <clipPath id="eggClip">
          <path d="M160 28 C218 28, 250 118, 250 190 C250 258, 210 302, 160 302 C110 302, 70 258, 70 190 C70 118, 102 28, 160 28 Z" />
        </clipPath>
      </defs>

      {/* Ambient warm lamp halo */}
      <circle cx="160" cy="172" r="148" fill="url(#lampHalo)" className="anim-lamp-glow" />

      {/* Main glowing egg body */}
      <path
        d="M160 28 C218 28, 250 118, 250 190 C250 258, 210 302, 160 302 C110 302, 70 258, 70 190 C70 118, 102 28, 160 28 Z"
        fill="url(#eggGlow)"
        stroke="#24130B"
        strokeWidth="4"
      />

      <g clipPath="url(#eggClip)">
        {/* Bright Air Cell at blunt top end */}
        <path
          d={`M64 20 L256 20 L256 ${airCellLineY} Q160 ${airCellLineY + 26} 64 ${airCellLineY + (clampedDay >= 14 ? 8 : 0)} Z`}
          fill="url(#airCellGlow)"
          opacity="0.92"
        />
        <path
          d={`M64 ${airCellLineY + (clampedDay >= 14 ? 8 : 0)} Q160 ${airCellLineY + 26} 256 ${airCellLineY}`}
          fill="none"
          stroke="#9B521F"
          strokeWidth="2.2"
          strokeDasharray="6 4"
          opacity="0.7"
        />

        {/* STAGE 1: Days 1-3 — Blastoderm & Tiny Pulsing Heart Dot */}
        {stage.candlingMode === 'blastoderm' && (
          <g>
            {/* Warm golden yolk orb */}
            <circle cx="162" cy="176" r="56" fill="#E87A2A" opacity="0.45" />
            <circle cx="162" cy="176" r="32" fill="#DC581B" opacity="0.32" />
            {/* Tiny beating heart spot */}
            <g className={clampedDay >= 2 ? 'anim-heartbeat' : ''} style={{ transformOrigin: '162px 172px' }}>
              <circle cx="162" cy="172" r={clampedDay === 1 ? 5 : clampedDay === 2 ? 7.5 : 9.5} fill="#8C1D13" />
              <circle cx="162" cy="172" r={clampedDay === 1 ? 2.5 : 4} fill="#E63B2E" />
            </g>
            {clampedDay >= 3 && (
              <g stroke="#7A1810" strokeWidth="1.6" opacity="0.65" fill="none">
                <path d="M162 172 Q142 156 128 162" />
                <path d="M162 172 Q184 158 198 168" />
                <path d="M162 172 Q156 196 144 210" />
                <path d="M162 172 Q178 192 186 208" />
              </g>
            )}
          </g>
        )}

        {/* STAGE 2: Days 4-7 — Spider-web Blood Vessels & Eye Spot */}
        {stage.candlingMode === 'vessels' && (
          <g className="anim-embryo-swim" style={{ transformOrigin: '160px 180px' }}>
            {/* Spider-web vessels */}
            <g stroke="#6E1611" strokeWidth="2.1" fill="none" opacity="0.72" strokeLinecap="round">
              <path d="M158 176 Q130 152 104 166 Q92 172 86 184" />
              <path d="M132 162 Q122 142 110 132" />
              <path d="M158 176 Q188 150 218 166 Q228 174 236 190" />
              <path d="M188 160 Q198 138 214 128" />
              <path d="M158 176 Q142 212 118 232 Q108 240 100 256" />
              <path d="M158 176 Q178 210 202 230 Q212 242 220 260" />
              <path d="M158 176 Q160 222 164 268" />
            </g>
            {/* Curved embryo silhouette */}
            <path
              d="M142 170 C138 150, 162 140, 174 156 C182 166, 174 188, 158 192 C148 194, 144 184, 142 170 Z"
              fill="#4E160D"
              opacity="0.88"
            />
            {/* Big dark embryonic eye spot */}
            <circle cx="164" cy="158" r="7.5" fill="#1C0906" />
            <circle cx="166" cy="156" r="2" fill="#FFB35C" opacity="0.5" />
            {/* Tiny pulsing heart dot */}
            <circle cx="152" cy="178" r="5" fill="#D93025" className="anim-heartbeat" style={{ transformOrigin: '152px 178px' }} />
          </g>
        )}

        {/* STAGE 3: Days 8-12 — Forming Wings, Beak & Toes */}
        {stage.candlingMode === 'eye_limb' && (
          <g className="anim-embryo-swim" style={{ transformOrigin: '160px 186px' }}>
            <g stroke="#5F120E" strokeWidth="2.4" fill="none" opacity="0.6" strokeLinecap="round">
              <path d="M150 180 Q114 148 84 166" />
              <path d="M170 180 Q210 150 238 170" />
              <path d="M152 210 Q118 238 92 272" />
              <path d="M172 210 Q204 240 228 272" />
              <path d="M160 144 Q158 118 170 98" />
            </g>
            {/* Recognizable baby chick shadow */}
            <path
              d="M118 196 C112 166, 134 144, 158 148 C178 152, 184 166, 180 180 C196 186, 206 206, 198 228 C190 250, 158 258, 136 244 C118 232, 114 214, 118 196 Z"
              fill="#3F140A"
              opacity="0.88"
            />
            {/* Tiny wing bud */}
            <path d="M142 204 C156 196, 174 204, 176 220" stroke="#7A2A14" strokeWidth="4" fill="none" strokeLinecap="round" />
            {/* Tiny beak pointing toward air cell */}
            <path d="M176 158 L194 152 L180 167 Z" fill="#3F140A" />
            {/* Eye */}
            <circle cx="164" cy="160" r="8.5" fill="#1C0906" />
          </g>
        )}

        {/* STAGE 4: Days 13-17 — Dense Dark Chick Filling Most of Shell */}
        {stage.candlingMode === 'feathers' && (
          <g>
            <path
              d="M66 118 Q130 98 164 114 Q202 106 254 128 L254 310 L66 310 Z"
              fill="#2B1109"
              opacity="0.91"
            />
            {/* Soft feathery edge silhouettes near the glowing air line */}
            <path
              d="M78 118 Q94 106 112 114 Q134 94 156 110 Q176 92 198 112 Q220 108 242 126"
              fill="none"
              stroke="#4C2214"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {/* Subtle breathing pulse near top edge */}
            <g className="anim-breathe" style={{ transformOrigin: '160px 180px' }}>
              <path d="M138 140 C150 124, 176 124, 186 142" fill="#3B190E" />
            </g>
            {/* Few thick vessels glowing along bottom right */}
            <path d="M190 128 Q216 168 232 224" stroke="#8C2C14" strokeWidth="3" fill="none" opacity="0.45" />
          </g>
        )}

        {/* STAGE 5: Days 18-20 — Lockdown & Internal Pip Beak Inside Air Cell */}
        {stage.candlingMode === 'lockdown' && (
          <g>
            <path
              d="M66 124 Q124 108 162 122 Q208 112 254 134 L254 310 L66 310 Z"
              fill="#240F08"
              opacity="0.95"
            />
            {/* Cute beak silhouette poked UP into the glowing air cell! */}
            <g className="anim-egg-wobble" style={{ transformOrigin: '162px 116px' }}>
              <path d="M150 122 L168 82 L182 118 Z" fill="#2A120A" />
              <circle cx="168" cy="84" r="3" fill="#FFD166" />
            </g>
          </g>
        )}

        {/* STAGE 6: Day 21 — External Pip & Hatching Crack Glow */}
        {stage.candlingMode === 'hatch' && (
          <g>
            <path
              d="M66 128 Q128 114 168 126 Q210 116 254 136 L254 310 L66 310 Z"
              fill="#210D07"
              opacity="0.96"
            />
            {/* Bright daylight beaming in through the pip hole */}
            <g className="anim-egg-pip" style={{ transformOrigin: '164px 104px' }}>
              <path d="M148 122 L164 78 L184 120 Z" fill="#2A120A" />
              <polygon
                points="156,92 164,72 174,88 188,82 176,98 184,114 168,104 152,114 158,98 144,86"
                fill="#FFFFFF"
                opacity="0.92"
              />
            </g>
          </g>
        )}

        {/* Shell shading rim */}
        <path
          d="M160 28 C218 28, 250 118, 250 190 C250 258, 210 302, 160 302 C110 302, 70 258, 70 190 C70 118, 102 28, 160 28 Z"
          fill="none"
          stroke="#4A1D0E"
          strokeWidth="12"
          opacity="0.28"
        />
      </g>

      {/* Clean wooden flashlight/candler base under the egg */}
      <path d="M114 300 L206 300 L216 330 L104 330 Z" fill="#3B2B20" stroke="#1E140E" strokeWidth="3" strokeLinejoin="round" />
      <rect x="122" y="294" width="76" height="10" rx="4" fill="#6D5340" stroke="#1E140E" strokeWidth="2.5" />

      {/* Optional Educational Callout Labels */}
      {showLabels && (
        <g fontFamily="DM Sans, sans-serif" fontSize="11.5" fontWeight="600">
          {/* Air cell label */}
          <line x1="214" y1="54" x2="254" y2="42" stroke="#FFF4D8" strokeWidth="1.6" strokeDasharray="3 2" />
          <text x="258" y="46" fill="#FFF8E7">Air cell</text>

          {/* Dynamic stage callout */}
          {stage.candlingMode === 'blastoderm' && (
            <>
              <line x1="170" y1="172" x2="246" y2="176" stroke="#FFF4D8" strokeWidth="1.6" strokeDasharray="3 2" />
              <text x="250" y="180" fill="#FFF8E7">{clampedDay >= 2 ? 'Heartbeat' : 'Yolk germ'}</text>
            </>
          )}
          {stage.candlingMode === 'vessels' && (
            <>
              <line x1="171" y1="158" x2="244" y2="148" stroke="#FFF4D8" strokeWidth="1.6" strokeDasharray="3 2" />
              <text x="248" y="152" fill="#FFF8E7">Eye spot</text>
              <line x1="112" y1="226" x2="56" y2="236" stroke="#FFF4D8" strokeWidth="1.6" strokeDasharray="3 2" />
              <text x="12" y="240" fill="#FFF8E7">Vessels</text>
            </>
          )}
          {stage.candlingMode === 'eye_limb' && (
            <>
              <line x1="184" y1="156" x2="244" y2="144" stroke="#FFF4D8" strokeWidth="1.6" strokeDasharray="3 2" />
              <text x="248" y="148" fill="#FFF8E7">Beak bud</text>
              <line x1="138" y1="224" x2="64" y2="238" stroke="#FFF4D8" strokeWidth="1.6" strokeDasharray="3 2" />
              <text x="12" y="242" fill="#FFF8E7">Chick form</text>
            </>
          )}
          {stage.candlingMode === 'feathers' && (
            <>
              <line x1="196" y1="184" x2="246" y2="184" stroke="#FFF4D8" strokeWidth="1.6" strokeDasharray="3 2" />
              <text x="250" y="188" fill="#FFF8E7">Down body</text>
            </>
          )}
          {stage.candlingMode === 'lockdown' && (
            <>
              <line x1="172" y1="88" x2="244" y2="88" stroke="#FFF4D8" strokeWidth="1.6" strokeDasharray="3 2" />
              <text x="248" y="92" fill="#FFF8E7">Internal pip</text>
            </>
          )}
          {stage.candlingMode === 'hatch' && (
            <>
              <line x1="182" y1="90" x2="240" y2="88" stroke="#FFF4D8" strokeWidth="1.6" strokeDasharray="3 2" />
              <text x="244" y="92" fill="#FFF8E7">{isHatching ? 'Zipping!' : 'Pip crack'}</text>
            </>
          )}
        </g>
      )}
    </svg>
  );
};
