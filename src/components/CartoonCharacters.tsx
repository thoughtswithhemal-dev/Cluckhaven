import React from 'react';
import { BreedProfile, EggStatus } from '../types/farm';

const OUTLINE = '#2D1F14';

interface MoodProps {
  mood: 'happy' | 'caution' | 'alert' | 'celebrate';
  className?: string;
}

export const MotherHenSvg: React.FC<MoodProps> = ({ mood, className = '' }) => {
  const isAlert = mood === 'alert';
  const isCelebrate = mood === 'celebrate';
  const isCaution = mood === 'caution';

  return (
    <svg
      viewBox="0 0 180 165"
      className={`select-none ${className}`}
      role="img"
      aria-label={`Mother hen Henny looking ${mood}`}
    >
      {/* Tail feathers */}
      <g className={isCelebrate ? 'anim-chick-waddle' : 'anim-breathe'}>
        <path
          d="M36 96 C12 72, 12 42, 34 36 C44 48, 52 66, 54 88 Z"
          fill="#8E4E2D"
          stroke={OUTLINE}
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <path
          d="M28 106 C6 92, 6 66, 24 58 C34 68, 42 84, 48 102 Z"
          fill="#B66A3E"
          stroke={OUTLINE}
          strokeWidth="3.5"
          strokeLinejoin="round"
        />

        {/* Body */}
        <path
          d="M34 102 C30 62, 64 46, 98 54 C128 60, 146 84, 142 114 C138 140, 114 150, 82 150 C52 150, 36 134, 34 102 Z"
          fill="#D48450"
          stroke={OUTLINE}
          strokeWidth="3.5"
        />

        {/* Cream chest feathers */}
        <path
          d="M78 72 C108 72, 134 90, 134 118 C120 138, 92 142, 70 134 C58 118, 60 88, 78 72 Z"
          fill="#F9DFBA"
        />

        {/* Cozy speckles */}
        <circle cx="58" cy="108" r="3" fill="#B56638" opacity="0.7" />
        <circle cx="68" cy="120" r="2.6" fill="#B56638" opacity="0.65" />
        <circle cx="54" cy="124" r="2.4" fill="#B56638" opacity="0.65" />

        {/* Wing */}
        <g
          style={{
            transformOrigin: '62px 92px',
            transform: isCelebrate ? 'rotate(-16deg)' : isAlert ? 'rotate(-10deg)' : 'rotate(0deg)',
            transition: 'transform 250ms ease',
          }}
        >
          <path
            d="M52 88 C68 82, 92 94, 96 116 C84 128, 60 128, 48 114 C42 104, 44 92, 52 88 Z"
            fill="#C06D3E"
            stroke={OUTLINE}
            strokeWidth="3.2"
          />
          <path d="M58 106 C68 110, 78 108, 86 102" fill="none" stroke={OUTLINE} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M62 116 C72 118, 82 116, 88 110" fill="none" stroke={OUTLINE} strokeWidth="2.4" strokeLinecap="round" />
        </g>

        {/* Neck & Head */}
        <circle cx="116" cy="58" r="29" fill="#E39760" stroke={OUTLINE} strokeWidth="3.5" />
        <ellipse cx="116" cy="68" rx="18" ry="12" fill="#F9DFBA" opacity="0.65" />

        {/* Red comb */}
        <path
          d="M100 32 C98 16, 110 12, 116 24 C122 10, 136 14, 132 28 C142 22, 148 34, 134 40 C122 36, 108 36, 100 32 Z"
          fill="#C84B31"
          stroke={OUTLINE}
          strokeWidth="3"
          strokeLinejoin="round"
        />

        {/* Rosy cheek */}
        <ellipse cx="114" cy="64" rx="6.5" ry="4" fill="#EB8273" opacity="0.65" />

        {/* Eye */}
        <g className="anim-blink" style={{ transformOrigin: '124px 52px' }}>
          {isCelebrate ? (
            <path d="M118 53 C121 47, 127 47, 130 53" fill="none" stroke={OUTLINE} strokeWidth="3.2" strokeLinecap="round" />
          ) : (
            <>
              <circle cx="124" cy="52" r={isAlert ? '5.5' : '4.5'} fill={OUTLINE} />
              <circle cx="125.6" cy="50.4" r="1.7" fill="#FFFFFF" />
            </>
          )}
        </g>

        {/* Eyebrow when alert or caution */}
        {(isAlert || isCaution) && (
          <path
            d={isAlert ? 'M116 42 L131 45' : 'M117 44 Q124 41 131 44'}
            stroke={OUTLINE}
            strokeWidth="2.8"
            strokeLinecap="round"
            fill="none"
          />
        )}

        {/* Wattle */}
        <path
          d="M138 66 C146 72, 144 82, 136 80 C131 79, 132 70, 138 66 Z"
          fill="#C84B31"
          stroke={OUTLINE}
          strokeWidth="2.8"
        />

        {/* Beak */}
        <path
          d={isCelebrate || isAlert ? 'M140 53 L161 56 L142 63 L158 68 L139 67 Z' : 'M141 53 L161 60 L140 67 Z'}
          fill="#EFA12E"
          stroke={OUTLINE}
          strokeWidth="3"
          strokeLinejoin="round"
        />

        {/* Joyful musical sparkle lines when celebrating */}
        {isCelebrate && (
          <g stroke="#E09F24" strokeWidth="3" strokeLinecap="round">
            <path d="M148 22 L156 14" />
            <path d="M158 32 L168 30" />
            <path d="M90 18 L84 9" />
          </g>
        )}
      </g>
    </svg>
  );
};

export const FarmerSvg: React.FC<MoodProps> = ({ mood, className = '' }) => {
  const isAlert = mood === 'alert';
  const isCelebrate = mood === 'celebrate';
  const isCaution = mood === 'caution';

  return (
    <svg
      viewBox="0 0 155 190"
      className={`select-none ${className}`}
      role="img"
      aria-label={`Farmer Barnaby looking ${mood}`}
    >
      <g className="anim-breathe">
        {/* Back arm waving when celebrating */}
        <g
          style={{
            transformOrigin: '42px 116px',
            transform: isCelebrate ? 'rotate(-36deg)' : isAlert ? 'rotate(-20deg)' : 'rotate(0deg)',
            transition: 'transform 260ms ease',
          }}
        >
          <path
            d="M44 114 C28 118, 22 132, 26 144 C32 148, 40 144, 44 134"
            fill="#C84B31"
            stroke={OUTLINE}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <circle cx="26" cy="144" r="8" fill="#F2C7A2" stroke={OUTLINE} strokeWidth="3" />
        </g>

        {/* Torso / Red plaid shirt */}
        <path
          d="M42 110 C42 98, 112 98, 112 110 L118 168 C118 176, 36 176, 36 168 Z"
          fill="#C84B31"
          stroke={OUTLINE}
          strokeWidth="3.5"
        />
        {/* Plaid lines */}
        <path d="M52 106 L52 170 M78 102 L78 170 M102 106 L102 170" stroke="#9B321C" strokeWidth="2.5" opacity="0.5" />
        <path d="M40 124 L114 124 M38 144 L116 144" stroke="#9B321C" strokeWidth="2.5" opacity="0.4" />

        {/* Denim Overalls */}
        <path
          d="M52 114 L64 114 L64 128 L92 128 L92 114 L104 114 L112 170 C90 176, 62 176, 42 170 Z"
          fill="#3E6B92"
          stroke={OUTLINE}
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <rect x="64" y="138" width="28" height="20" rx="5" fill="#355D80" stroke={OUTLINE} strokeWidth="2.5" />
        <circle cx="58" cy="128" r="3.6" fill="#E9AE3B" stroke={OUTLINE} strokeWidth="2" />
        <circle cx="98" cy="128" r="3.6" fill="#E9AE3B" stroke={OUTLINE} strokeWidth="2" />

        {/* Wooden clipboard in right hand */}
        <g transform="translate(96, 128) rotate(8)">
          <rect x="0" y="0" width="32" height="38" rx="4" fill="#B57E4C" stroke={OUTLINE} strokeWidth="2.8" />
          <rect x="4" y="6" width="24" height="27" rx="2" fill="#FFFDF8" stroke={OUTLINE} strokeWidth="2" />
          <rect x="10" y="-3" width="12" height="6" rx="2" fill="#6F7D85" stroke={OUTLINE} strokeWidth="2" />
          <line x1="8" y1="14" x2="24" y2="14" stroke="#C6B49E" strokeWidth="2" />
          <line x1="8" y1="20" x2="21" y2="20" stroke="#C6B49E" strokeWidth="2" />
          <line x1="8" y1="26" x2="18" y2="26" stroke="#3D7A4F" strokeWidth="2" />
        </g>
        <circle cx="118" cy="150" r="8" fill="#F2C7A2" stroke={OUTLINE} strokeWidth="3" />

        {/* Neck */}
        <rect x="68" y="92" width="18" height="16" rx="6" fill="#E6B48B" stroke={OUTLINE} strokeWidth="3" />

        {/* Head */}
        <circle cx="77" cy="70" r="30" fill="#F2C7A2" stroke={OUTLINE} strokeWidth="3.5" />

        {/* Ears */}
        <circle cx="47" cy="72" r="6.5" fill="#F2C7A2" stroke={OUTLINE} strokeWidth="3" />
        <circle cx="107" cy="72" r="6.5" fill="#F2C7A2" stroke={OUTLINE} strokeWidth="3" />

        {/* Warm beard stubble / side hair */}
        <path d="M51 56 C48 64, 48 70, 52 72" fill="#6E442A" />
        <path d="M103 56 C106 64, 106 70, 102 72" fill="#6E442A" />

        {/* Rosy cheeks */}
        <ellipse cx="60" cy="78" rx="6" ry="3.8" fill="#EB8D7D" opacity="0.58" />
        <ellipse cx="94" cy="78" rx="6" ry="3.8" fill="#EB8D7D" opacity="0.58" />

        {/* Eyes */}
        <g className="anim-blink" style={{ transformOrigin: '77px 68px' }}>
          {isCelebrate ? (
            <>
              <path d="M61 69 C64 63, 70 63, 72 69" fill="none" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
              <path d="M82 69 C85 63, 91 63, 93 69" fill="none" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="66" cy="68" r="3.6" fill={OUTLINE} />
              <circle cx="88" cy="68" r="3.6" fill={OUTLINE} />
              <circle cx="67.2" cy="66.8" r="1.2" fill="#FFFFFF" />
              <circle cx="89.2" cy="66.8" r="1.2" fill="#FFFFFF" />
            </>
          )}
        </g>

        {/* Brows */}
        <path
          d={isAlert ? 'M60 58 L71 61' : isCaution ? 'M60 60 Q66 57 71 60' : 'M60 60 Q66 57 72 59'}
          stroke="#6E442A"
          strokeWidth="2.8"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={isAlert ? 'M94 58 L83 61' : isCaution ? 'M83 60 Q88 57 94 60' : 'M82 59 Q88 57 94 60'}
          stroke="#6E442A"
          strokeWidth="2.8"
          strokeLinecap="round"
          fill="none"
        />

        {/* Nose */}
        <path d="M76 70 Q80 76 75 78" fill="none" stroke="#C9926E" strokeWidth="2.6" strokeLinecap="round" />

        {/* Mouth */}
        {isAlert ? (
          <ellipse cx="77" cy="86" rx="5.5" ry="6" fill="#8C392C" stroke={OUTLINE} strokeWidth="2.5" />
        ) : isCaution ? (
          <path d="M69 86 Q77 82 85 86" fill="none" stroke={OUTLINE} strokeWidth="2.8" strokeLinecap="round" />
        ) : isCelebrate ? (
          <path d="M65 83 Q77 96 89 83 Z" fill="#8C392C" stroke={OUTLINE} strokeWidth="2.5" strokeLinejoin="round" />
        ) : (
          <path d="M67 83 Q77 92 87 83" fill="none" stroke={OUTLINE} strokeWidth="2.8" strokeLinecap="round" />
        )}

        {/* Straw hat brim */}
        <ellipse cx="77" cy="48" rx="56" ry="15" fill="#E8BE67" stroke={OUTLINE} strokeWidth="3.5" />
        {/* Straw hat crown */}
        <path
          d="M46 46 C48 16, 62 10, 77 10 C92 10, 106 16, 108 46 C94 52, 60 52, 46 46 Z"
          fill="#F0CA73"
          stroke={OUTLINE}
          strokeWidth="3.5"
        />
        {/* Red ribbon band */}
        <path d="M47 41 C63 47, 91 47, 107 41 L107 47 C91 53, 63 53, 47 47 Z" fill="#C84B31" stroke={OUTLINE} strokeWidth="2.4" />
        {/* Wheat sprig tucked in hat */}
        <path d="M101 38 L120 20" stroke="#D99B26" strokeWidth="2.8" strokeLinecap="round" />
        <ellipse cx="117" cy="22" rx="3.2" ry="6" transform="rotate(35 117 22)" fill="#F3CE68" stroke={OUTLINE} strokeWidth="1.5" />
      </g>
    </svg>
  );
};

export const RoosterSvg: React.FC<{ className?: string; crowing?: boolean }> = ({ className = '', crowing = false }) => (
  <svg viewBox="0 0 110 110" className={`select-none ${className}`} role="img" aria-label="Rooster Pip">
    <g className={crowing ? 'anim-chick-hop' : 'anim-breathe'}>
      {/* Legs */}
      <path d="M46 84 L44 98 M44 98 L38 100 M44 98 L50 100" stroke="#E0942B" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M62 84 L64 98 M64 98 L58 100 M64 98 L70 100" stroke="#E0942B" strokeWidth="3.2" strokeLinecap="round" />

      {/* Stylish curved tail feathers */}
      <path d="M28 60 C6 46, 8 18, 28 20 C22 36, 30 48, 38 56 Z" fill="#2A6E6B" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
      <path d="M32 66 C12 58, 12 34, 28 32 C26 44, 34 54, 42 62 Z" fill="#3C8D7E" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />

      {/* Body */}
      <path
        d="M32 66 C30 42, 54 32, 74 44 C86 52, 88 74, 72 84 C56 90, 34 84, 32 66 Z"
        fill="#F4E6C8"
        stroke={OUTLINE}
        strokeWidth="3"
      />
      {/* Wing */}
      <path d="M44 58 C56 54, 68 62, 66 74 C56 78, 44 74, 42 66 Z" fill="#C46A3B" stroke={OUTLINE} strokeWidth="2.6" />

      {/* Head */}
      <circle cx="72" cy="40" r="16" fill="#D47441" stroke={OUTLINE} strokeWidth="3" />
      {/* Comb */}
      <path
        d="M62 24 C61 13, 69 12, 72 20 C75 11, 84 14, 81 24 Z"
        fill="#C84B31"
        stroke={OUTLINE}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Eye */}
      <circle cx="77" cy="37" r="2.7" fill={OUTLINE} />
      <circle cx="78" cy="36" r="1" fill="#FFF" />
      {/* Beak */}
      <path d="M87 38 L100 42 L86 46 Z" fill="#EFA12E" stroke={OUTLINE} strokeWidth="2.4" strokeLinejoin="round" />
      {/* Wattle */}
      <circle cx="85" cy="49" r="4" fill="#C84B31" stroke={OUTLINE} strokeWidth="2" />
    </g>
  </svg>
);

interface CartoonEggProps {
  breed: BreedProfile;
  status: EggStatus;
  hatchProgress: number;
  selected?: boolean;
  restAngle?: number;
  turnAnimTick?: number;
  showWarmGlow?: boolean;
  className?: string;
}

export const CartoonEggSvg: React.FC<CartoonEggProps> = ({
  breed,
  status,
  hatchProgress,
  selected = false,
  restAngle = 0,
  turnAnimTick = 0,
  showWarmGlow = false,
  className = '',
}) => {
  const isPipping = status === 'internal_pip' || status === 'external_pip' || status === 'hatching';
  const isHatched = status === 'hatched';

  const wobbleClass =
    status === 'hatching' || status === 'external_pip'
      ? 'anim-egg-pip'
      : status === 'internal_pip'
        ? 'anim-egg-wobble'
        : '';

  if (isHatched) {
    // Broken cheerful eggshell halves resting in the straw
    return (
      <svg viewBox="0 0 88 92" className={`select-none ${className}`} role="img" aria-label={`${breed.name} hatched eggshell`}>
        {/* Bottom shell cup */}
        <path
          d="M16 56 L26 48 L36 58 L46 47 L56 58 L66 49 L72 58 C74 74, 62 84, 44 84 C26 84, 14 74, 16 56 Z"
          fill={breed.shellColor}
          stroke={OUTLINE}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path d="M22 60 C26 72, 36 78, 52 78 C62 78, 68 72, 70 62" fill="none" stroke={breed.shellShadow} strokeWidth="3" opacity="0.7" />
        {/* Tiny popped lid tucked behind */}
        <path
          d="M52 38 C56 26, 70 22, 78 30 L74 44 L66 39 L60 46 Z"
          fill={breed.shellColor}
          stroke={OUTLINE}
          strokeWidth="2.8"
          strokeLinejoin="round"
          opacity="0.92"
        />
      </svg>
    );
  }

  return (
    <div
      key={turnAnimTick}
      className={`${turnAnimTick > 0 ? 'anim-egg-turn' : ''} ${className}`}
      style={{ transform: `rotate(${restAngle}deg)` }}
    >
      <svg
        viewBox="0 0 88 106"
        className={`w-full h-full select-none overflow-visible ${wobbleClass}`}
        role="img"
        aria-label={`${breed.name} egg`}
      >
        {/* Selection halo ring */}
        {selected && (
          <ellipse
            cx="44"
            cy="55"
            rx="38"
            ry="47"
            fill="none"
            stroke="#E09F24"
            strokeWidth="4"
            strokeDasharray="7 5"
          />
        )}

        {/* Warm candling/internal glow hint */}
        {showWarmGlow && (
          <ellipse cx="44" cy="54" rx="33" ry="42" fill="#F8B44B" opacity="0.28" />
        )}

        {/* Main egg shadow */}
        <ellipse cx="44" cy="94" rx="22" ry="6" fill="rgba(45, 31, 20, 0.22)" />

        {/* Egg silhouette */}
        <path
          d="M44 10 C64 10, 74 40, 74 62 C74 82, 60 94, 44 94 C28 94, 14 82, 14 62 C14 40, 24 10, 44 10 Z"
          fill={breed.shellColor}
          stroke={OUTLINE}
          strokeWidth="3.5"
        />

        {/* Lower shading */}
        <path
          d="M66 42 C72 58, 70 84, 46 92 C60 88, 66 72, 60 44 Z"
          fill={breed.shellShadow}
          opacity="0.55"
        />

        {/* Glossy storybook highlight */}
        <ellipse
          cx="31"
          cy="38"
          rx="6"
          ry="13"
          transform="rotate(14 31 38)"
          fill="#FFFFFF"
          opacity="0.52"
        />

        {/* Optional shell speckles */}
        {breed.shellSpeckle && (
          <g fill={breed.shellSpeckle} opacity="0.55">
            <circle cx="52" cy="30" r="2.2" />
            <circle cx="60" cy="48" r="1.8" />
            <circle cx="34" cy="68" r="2.3" />
            <circle cx="50" cy="74" r="1.7" />
            <circle cx="44" cy="44" r="1.5" />
            <circle cx="28" cy="54" r="1.6" />
          </g>
        )}

        {/* Cute pipping & hatching cracks */}
        {(status === 'external_pip' || status === 'hatching') && (
          <g>
            {/* Star crack */}
            <path
              d="M36 42 L43 46 L48 39 L47 47 L56 48 L47 52 L44 60 L41 51 L32 50 L40 47 Z"
              fill="#6A452B"
              opacity={hatchProgress > 35 ? 1 : 0.78}
            />
            <path
              d="M28 46 L39 48 M48 40 L55 32 M47 52 L60 56 M44 60 L40 70"
              stroke={OUTLINE}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </g>
        )}

        {/* Zipping ring + peeking bright cartoon eyes & beak! */}
        {status === 'hatching' && hatchProgress >= 40 && (
          <g>
            <path
              d="M17 53 L28 46 L38 55 L48 45 L58 55 L69 47 L72 52"
              fill="none"
              stroke={OUTLINE}
              strokeWidth="3"
              strokeLinejoin="round"
            />
            {/* Dark opening revealing baby chick */}
            <path
              d="M26 48 L38 55 L48 45 L58 55 L64 50 L62 60 C52 66, 36 66, 26 58 Z"
              fill="#3E2A1C"
            />
            {/* Little peeking beak */}
            <path d="M40 53 L48 53 L44 60 Z" fill={breed.beakColor} stroke={OUTLINE} strokeWidth="2" strokeLinejoin="round" />
            {/* Curious peeking eye */}
            <circle cx="36" cy="51" r="2.2" fill="#FFF" />
            <circle cx="36" cy="51" r="1.2" fill={OUTLINE} />
            <circle cx="52" cy="51" r="2.2" fill="#FFF" />
            <circle cx="52" cy="51" r="1.2" fill={OUTLINE} />
          </g>
        )}

        {/* Gentle vibration arcs when pipping */}
        {isPipping && (
          <g stroke="#2D1F14" strokeWidth="2.4" strokeLinecap="round" opacity="0.65">
            <path d="M10 38 C7 44, 7 50, 10 56" fill="none" />
            <path d="M78 38 C81 44, 81 50, 78 56" fill="none" />
          </g>
        )}
      </svg>
    </div>
  );
};

interface CartoonChickProps {
  breed: BreedProfile;
  hopping?: boolean;
  facing?: 1 | -1;
  size?: number;
  className?: string;
}

export const CartoonChickSvg: React.FC<CartoonChickProps> = ({
  breed,
  hopping = false,
  facing = 1,
  size = 76,
  className = '',
}) => (
  <svg
    viewBox="0 0 92 92"
    width={size}
    height={size}
    className={`select-none overflow-visible ${hopping ? 'anim-chick-hop' : 'anim-chick-waddle'} ${className}`}
    style={{ transform: `scaleX(${facing})` }}
    role="img"
    aria-label={`Fuzzy ${breed.name} chick`}
  >
    {/* Ground shadow */}
    <ellipse cx="46" cy="83" rx="20" ry="5" fill="rgba(45, 31, 20, 0.2)" />

    {/* Little orange feet */}
    <path d="M36 74 L34 83 M34 83 L28 84 M34 83 L39 85" stroke="#E08C2C" strokeWidth="3.2" strokeLinecap="round" />
    <path d="M56 74 L58 83 M58 83 L52 85 M58 83 L64 84" stroke="#E08C2C" strokeWidth="3.2" strokeLinecap="round" />

    {/* Fluffy round body */}
    <circle cx="46" cy="52" r="27" fill={breed.chickBody} stroke={OUTLINE} strokeWidth="3.2" />

    {/* Soft belly highlight */}
    <ellipse cx="48" cy="61" rx="18" ry="14" fill={breed.chickBelly} opacity="0.72" />

    {/* Fluffy head crest tuft */}
    <path
      d="M36 27 C34 15, 44 16, 46 25 C50 13, 60 16, 56 27"
      fill={breed.chickTuft ?? breed.chickBody}
      stroke={OUTLINE}
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Little flapping wing */}
    <path
      d="M24 52 C18 60, 26 70, 38 64 C38 56, 32 50, 24 52 Z"
      fill={breed.chickWing}
      stroke={OUTLINE}
      strokeWidth="2.8"
      strokeLinejoin="round"
    />

    {/* Rosy cheeks */}
    <ellipse cx="44" cy="52" rx="4.8" ry="2.8" fill="#F08A7C" opacity="0.65" />
    <ellipse cx="67" cy="52" rx="4.2" ry="2.6" fill="#F08A7C" opacity="0.6" />

    {/* Cute blinking eyes */}
    <g className="anim-blink" style={{ transformOrigin: '56px 44px' }}>
      <circle cx="49" cy="44" r="3.6" fill={OUTLINE} />
      <circle cx="50.3" cy="42.7" r="1.2" fill="#FFFFFF" />
      <circle cx="64" cy="44" r="3.3" fill={OUTLINE} />
      <circle cx="65.2" cy="42.7" r="1.1" fill="#FFFFFF" />
    </g>

    {/* Beak */}
    <path d="M56 47 L72 51 L56 56 Z" fill={breed.beakColor} stroke={OUTLINE} strokeWidth="2.6" strokeLinejoin="round" />
  </svg>
);
