/**
 * Illustrated storefront used by the before/after slider when no real photos are set.
 * Both versions share the exact same layout, so the two halves line up while dragging:
 *  - lit={false}: daytime shop with a plain, faded, flat painted text board
 *  - lit={true}:  the same shop at night with illuminated 3D channel letters
 */

const NAME = "FRESH MART";
const TAGLINE = "GROCERIES  ·  FRUITS  ·  DAILY NEEDS";
const font = "var(--font-heading), 'Arial Black', Arial, sans-serif";

// Shared geometry (viewBox 1600 x 900)
const BOARD = { x: 130, y: 250, w: 1340, h: 230 };
const TEXT_Y = 392;
const TAG_Y = 448;

function UpperFacade({ lit }: { lit: boolean }) {
  const glassDay = "#a9bfcc";
  return (
    <g>
      {[260, 1040].map((x, i) => (
        <g key={x}>
          <rect x={x} y={40} width={300} height={150} rx={4} fill={lit ? "#0d1014" : "#8d8577"} />
          <rect
            x={x + 10}
            y={50}
            width={280}
            height={130}
            fill={lit ? (i === 0 ? "url(#sf-window-warm)" : "#161b21") : glassDay}
          />
          <line x1={x + 150} y1={50} x2={x + 150} y2={180} stroke={lit ? "#0d1014" : "#8d8577"} strokeWidth={8} />
          {!lit && <path d={`M${x + 30} 180 L${x + 110} 50 L${x + 140} 50 L${x + 60} 180Z`} fill="#fff" opacity={0.25} />}
        </g>
      ))}
    </g>
  );
}

function Shopfront({ lit }: { lit: boolean }) {
  const pillar = lit ? "#1d2229" : "#c9c0b1";
  return (
    <g>
      {/* Pillars */}
      <rect x={130} y={520} width={90} height={340} fill={pillar} />
      <rect x={1380} y={520} width={90} height={340} fill={pillar} />
      {/* Glass front */}
      <rect x={220} y={530} width={1160} height={330} fill={lit ? "url(#sf-interior)" : "url(#sf-glass)"} />
      {/* Shelves seen through the glass */}
      {[600, 680, 760].map((y) => (
        <g key={y}>
          <rect x={250} y={y} width={420} height={10} fill={lit ? "#7a4a1c" : "#5e6b73"} opacity={lit ? 0.9 : 0.35} />
          <rect x={930} y={y} width={420} height={10} fill={lit ? "#7a4a1c" : "#5e6b73"} opacity={lit ? 0.9 : 0.35} />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => (
            <rect
              key={k}
              x={262 + k * 50}
              y={y - 34}
              width={34}
              height={34}
              rx={4}
              fill={["#e25d4a", "#f2b33d", "#5fb36b", "#e8875a"][k % 4]}
              opacity={lit ? 0.85 : 0.25}
            />
          ))}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => (
            <rect
              key={`r${k}`}
              x={942 + k * 50}
              y={y - 34}
              width={34}
              height={34}
              rx={4}
              fill={["#5fb36b", "#f2b33d", "#e25d4a", "#7fb4e0"][k % 4]}
              opacity={lit ? 0.85 : 0.25}
            />
          ))}
        </g>
      ))}
      {/* Door */}
      <rect x={720} y={560} width={160} height={300} fill={lit ? "#f7d9a0" : "#93a7b3"} opacity={lit ? 0.55 : 0.8} />
      <rect x={720} y={560} width={160} height={300} fill="none" stroke={lit ? "#2a2f36" : "#7d7568"} strokeWidth={8} />
      <rect x={858} y={690} width={8} height={50} rx={4} fill={lit ? "#c9c9c9" : "#5d5a55"} />
      {/* Window frames */}
      <rect x={220} y={530} width={1160} height={330} fill="none" stroke={lit ? "#2a2f36" : "#7d7568"} strokeWidth={10} />
      <line x1={720} y1={530} x2={720} y2={860} stroke={lit ? "#2a2f36" : "#7d7568"} strokeWidth={8} />
      <line x1={880} y1={530} x2={880} y2={860} stroke={lit ? "#2a2f36" : "#7d7568"} strokeWidth={8} />
      {/* Daylight reflections on the glass */}
      {!lit && (
        <g fill="#fff" opacity={0.28}>
          <path d="M300 860 L460 530 L520 530 L360 860Z" />
          <path d="M1000 860 L1160 530 L1190 530 L1030 860Z" />
        </g>
      )}
      {/* Pavement */}
      <rect x={0} y={860} width={1600} height={40} fill={lit ? "#1a1d21" : "#b3ab9e"} />
      {lit && <ellipse cx={800} cy={870} rx={620} ry={26} fill="#f7c77a" opacity={0.18} />}
    </g>
  );
}

/** Daytime: flat painted board, faded and weathered, unlit lamps. */
function FlatBoard() {
  return (
    <g>
      {/* Unlit gooseneck lamps */}
      {[420, 800, 1180].map((x) => (
        <g key={x} stroke="#5d5a55" strokeWidth={6} fill="none">
          <path d={`M${x} ${BOARD.y} L${x} ${BOARD.y - 40} Q${x} ${BOARD.y - 60} ${x + 30} ${BOARD.y - 55}`} />
          <path d={`M${x + 22} ${BOARD.y - 62} l30 8 l-6 14 l-30 -8z`} fill="#6e6a63" stroke="none" />
        </g>
      ))}
      {/* Metal frame + painted panel */}
      <rect x={BOARD.x - 8} y={BOARD.y - 8} width={BOARD.w + 16} height={BOARD.h + 16} rx={4} fill="#8b8f94" />
      <rect x={BOARD.x} y={BOARD.y} width={BOARD.w} height={BOARD.h} fill="#3b6a93" />
      <rect x={BOARD.x} y={BOARD.y} width={BOARD.w} height={BOARD.h} fill="url(#sf-fade)" />
      {/* Logo, painted flat */}
      <circle cx={250} cy={365} r={58} fill="#e9dfbf" opacity={0.9} />
      <path d="M232 395 C 220 350, 250 320, 285 330 C 285 370, 262 392, 232 395Z" fill="#3b6a93" />
      {/* Flat painted lettering */}
      <text
        x={820}
        y={TEXT_Y}
        textAnchor="middle"
        fontFamily={font}
        fontWeight={800}
        fontSize={128}
        letterSpacing={6}
        fill="#efe5c4"
        opacity={0.92}
      >
        {NAME}
      </text>
      <text x={820} y={TAG_Y} textAnchor="middle" fontFamily={font} fontWeight={600} fontSize={26} letterSpacing={4} fill="#efe5c4" opacity={0.7}>
        {TAGLINE}
      </text>
      {/* Rust streaks and bolts */}
      {[180, 560, 1040, 1420].map((x) => (
        <g key={x}>
          <circle cx={x} cy={BOARD.y + 16} r={5} fill="#6d6a66" />
          <rect x={x - 2} y={BOARD.y + 20} width={4} height={60} fill="#7a4b2a" opacity={0.35} />
        </g>
      ))}
    </g>
  );
}

/** Night: dark ACP backing with raised, illuminated 3D channel letters. */
function LitBoard() {
  const depth = [7, 6, 5, 4, 3, 2, 1];
  return (
    <g>
      {/* Light spill on the wall */}
      <ellipse cx={800} cy={BOARD.y + BOARD.h / 2} rx={820} ry={210} fill="url(#sf-spill)" />
      {/* ACP backing panel */}
      <rect x={BOARD.x - 8} y={BOARD.y - 8} width={BOARD.w + 16} height={BOARD.h + 16} rx={6} fill="#1f242a" />
      <rect x={BOARD.x} y={BOARD.y} width={BOARD.w} height={BOARD.h} rx={2} fill="#0b0d10" />
      {/* Edge-lit border */}
      <rect x={BOARD.x + 14} y={BOARD.y + 14} width={BOARD.w - 28} height={BOARD.h - 28} rx={4} fill="none" stroke="#6fe3f0" strokeWidth={2} opacity={0.5} filter="url(#sf-soft)" />

      {/* Logo: glowing 3D disc */}
      <circle cx={256} cy={371} r={58} fill="#1d6b3a" />
      <circle cx={250} cy={365} r={58} fill="#5fe08a" filter="url(#sf-glow)" opacity={0.7} />
      <circle cx={250} cy={365} r={58} fill="#7cf0a2" />
      <path d="M232 395 C 220 350, 250 320, 285 330 C 285 370, 262 392, 232 395Z" fill="#0b0d10" />

      {/* Halo glow behind the letters */}
      <text x={820} y={TEXT_Y} textAnchor="middle" fontFamily={font} fontWeight={800} fontSize={128} letterSpacing={6} fill="#8eefff" filter="url(#sf-halo)" opacity={0.75}>
        {NAME}
      </text>
      {/* Extruded sides */}
      {depth.map((d) => (
        <text
          key={d}
          x={820 + d * 1.3}
          y={TEXT_Y + d * 1.3}
          textAnchor="middle"
          fontFamily={font}
          fontWeight={800}
          fontSize={128}
          letterSpacing={6}
          fill={d > 4 ? "#3c444d" : "#59626c"}
        >
          {NAME}
        </text>
      ))}
      {/* Lit acrylic faces */}
      <text x={820} y={TEXT_Y} textAnchor="middle" fontFamily={font} fontWeight={800} fontSize={128} letterSpacing={6} fill="url(#sf-face)" filter="url(#sf-soft)">
        {NAME}
      </text>
      <text x={820} y={TAG_Y} textAnchor="middle" fontFamily={font} fontWeight={600} fontSize={26} letterSpacing={4} fill="#9ff3ff" filter="url(#sf-soft)">
        {TAGLINE}
      </text>
    </g>
  );
}

export default function StorefrontScene({ lit, label }: { lit: boolean; label: string }) {
  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={label}
      className="pointer-events-none absolute inset-0 size-full"
    >
      <defs>
        <linearGradient id="sf-wall-day" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ddd5c6" />
          <stop offset="1" stopColor="#cfc6b6" />
        </linearGradient>
        <linearGradient id="sf-wall-night" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0f1317" />
          <stop offset="1" stopColor="#181c21" />
        </linearGradient>
        <linearGradient id="sf-fade" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.12" />
          <stop offset="0.6" stopColor="#000" stopOpacity="0.05" />
          <stop offset="1" stopColor="#3a2a1a" stopOpacity="0.25" />
        </linearGradient>
        <linearGradient id="sf-glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9db2be" />
          <stop offset="1" stopColor="#7e939f" />
        </linearGradient>
        <linearGradient id="sf-interior" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe2a8" />
          <stop offset="1" stopColor="#d9923f" />
        </linearGradient>
        <linearGradient id="sf-window-warm" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd894" />
          <stop offset="1" stopColor="#c27a2e" />
        </linearGradient>
        <linearGradient id="sf-face" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#d8fbff" />
        </linearGradient>
        <radialGradient id="sf-spill">
          <stop offset="0" stopColor="#6fe3f0" stopOpacity="0.28" />
          <stop offset="1" stopColor="#6fe3f0" stopOpacity="0" />
        </radialGradient>
        <filter id="sf-halo" x="-20%" y="-60%" width="140%" height="220%">
          <feGaussianBlur stdDeviation="16" />
        </filter>
        <filter id="sf-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <filter id="sf-soft" x="-10%" y="-30%" width="120%" height="160%">
          <feGaussianBlur stdDeviation="1.6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <rect width={1600} height={900} fill={lit ? "url(#sf-wall-night)" : "url(#sf-wall-day)"} />
      <UpperFacade lit={lit} />
      {lit ? <LitBoard /> : <FlatBoard />}
      <Shopfront lit={lit} />
    </svg>
  );
}
