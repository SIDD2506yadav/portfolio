import type { ReactNode } from "react";

/** The colour that stands for each project across the homepage. */
export const tones: Record<string, string> = {
  koflip: "tone-koflip",
  "soar-copilot": "tone-copilot",
  lumino: "tone-lumino",
  "workflow-editor": "tone-workflow",
  "react-migration": "tone-migration",
  "multi-tenancy": "tone-tenancy",
};

const ink = "rgb(var(--color-content))";
const shadow = { filter: "drop-shadow(0 6px 10px rgb(0 0 0 / .18))" };

const pictures: Record<string, ReactNode> = {
  koflip: (
    <foreignObject x="52" y="54" width="348" height="246">
      <img
        src="/koflip-home.webp"
        alt=""
        width={2360}
        height={1480}
        loading="lazy"
        style={{ width: 420, maxWidth: "none", borderRadius: 10 }}
      />
    </foreignObject>
  ),
  "soar-copilot": (
    <g style={shadow}>
      <path d="M118 92v116" stroke="#9fb0ff" strokeWidth="4" />
      <rect x="54" y="52" width="128" height="46" rx="12" fill="#fff" />
      <rect x="54" y="127" width="128" height="46" rx="12" fill="#ff7a3c" />
      <rect x="54" y="202" width="128" height="46" rx="12" fill="#fff" />
      <g fill="#203fd1">
        <circle cx="78" cy="75" r="9" />
        <circle cx="78" cy="225" r="9" />
      </g>
      <circle cx="78" cy="150" r="9" fill="#fff" />
      <g fill="#c9d2fb">
        <rect x="98" y="71" width="62" height="8" rx="4" />
        <rect x="98" y="221" width="46" height="8" rx="4" />
      </g>
      <rect x="98" y="146" width="56" height="8" rx="4" fill="#fff" />
      <path
        fill="#fff"
        d="M232 84h104a18 18 0 0 1 18 18v64a18 18 0 0 1-18 18h-76l-28 24v-24a18 18 0 0 1-18-18v-64a18 18 0 0 1 18-18z"
      />
      <path
        d="M258 134l18 18 36-38"
        fill="none"
        stroke="#203fd1"
        strokeWidth="11"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  ),
  lumino: (
    <g style={shadow}>
      <rect x="66" y="46" width="138" height="280" rx="24" fill="#0e1e16" />
      <rect x="75" y="55" width="120" height="270" rx="16" fill="#fff" />
      <path
        fill="#ffd45c"
        d="M75 71a16 16 0 0 1 16-16h88a16 16 0 0 1 16 16v16H75z"
      />
      <rect x="86" y="102" width="98" height="92" rx="12" fill="#f3c9b5" />
      <path
        fill="#b7522d"
        d="M126 122h18c0 9 16 13 16 31 0 12-9 19-25 19s-25-7-25-19c0-18 16-22 16-31z"
      />
      <rect x="86" y="208" width="60" height="9" rx="4.500" fill="#0e1e16" />
      <rect x="86" y="230" width="98" height="30" rx="15" fill="#0e1e16" />
      <rect x="184" y="112" width="168" height="120" rx="18" fill="#fff" />
      <g fill="#107a48">
        <rect x="206" y="180" width="20" height="32" rx="5" />
        <rect x="238" y="160" width="20" height="52" rx="5" />
        <rect x="270" y="168" width="20" height="44" rx="5" />
        <rect x="302" y="134" width="20" height="78" rx="5" />
      </g>
    </g>
  ),
  "workflow-editor": (
    <>
      <path
        d="M150 100C200 100 190 70 238 70M150 100c60 0 44 112 100 112"
        fill="none"
        stroke={ink}
        strokeWidth="4"
      />
      <g style={shadow}>
        <rect x="50" y="72" width="106" height="56" rx="14" fill="#fff" />
        <rect x="236" y="42" width="106" height="56" rx="14" fill="#fff" />
        <rect
          x="236"
          y="176"
          width="124"
          height="66"
          rx="14"
          fill="#ff4f00"
          transform="rotate(-5 298 209)"
        />
        <path
          d="M322 214l12 48 11-17 20-3z"
          fill={ink}
          stroke="#fff"
          strokeWidth="4"
          strokeLinejoin="round"
        />
      </g>
      <g fill={ink}>
        <circle cx="76" cy="100" r="9" />
        <circle cx="262" cy="70" r="9" />
        <rect x="94" y="96" width="44" height="8" rx="4" />
        <rect x="280" y="66" width="44" height="8" rx="4" />
      </g>
    </>
  ),
  "react-migration": (
    <g style={shadow}>
      <g fill="#fff">
        <rect x="58" y="58" width="104" height="38" rx="9" />
        <rect x="58" y="104" width="104" height="38" rx="9" />
        <rect x="58" y="150" width="104" height="38" rx="9" />
        <rect x="58" y="196" width="104" height="38" rx="9" />
      </g>
      <path
        d="M186 146h40m-15-15l15 15-15 15"
        fill="none"
        stroke={ink}
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g fill="#203fd1">
        <rect x="250" y="150" width="104" height="38" rx="9" />
        <rect x="250" y="196" width="104" height="38" rx="9" />
      </g>
    </g>
  ),
  "multi-tenancy": (
    <>
      <path
        d="M200 110v54M200 132H92v32M200 132h108v32"
        fill="none"
        stroke={ink}
        strokeWidth="4"
      />
      <g style={shadow}>
        <rect x="136" y="46" width="128" height="68" rx="16" fill="#3e0c20" />
        <g fill="#fff">
          <rect x="44" y="160" width="96" height="88" rx="16" />
          <rect x="152" y="160" width="96" height="88" rx="16" />
          <rect x="260" y="160" width="96" height="88" rx="16" />
        </g>
      </g>
      <g fill="#f7bcd0">
        <circle cx="168" cy="80" r="10" />
        <circle cx="200" cy="80" r="10" />
        <circle cx="232" cy="80" r="10" />
      </g>
      <circle cx="92" cy="204" r="18" fill="#ff4f00" />
      <rect x="183" y="187" width="34" height="34" rx="6" fill="#203fd1" />
      <path fill="#107a48" d="M308 184l20 36h-40z" />
    </>
  ),
};

/** A small picture of a project, in its colour. The text beside it says what it is. */
export function ProjectPicture({ slug }: { slug: string }) {
  return (
    <div className={`tone ${tones[slug]} overflow-hidden rounded-[20px]`}>
      <svg
        viewBox="0 0 400 300"
        aria-hidden="true"
        className="block w-full transition-transform duration-slow ease-out group-hover:scale-[1.04]"
      >
        {pictures[slug]}
      </svg>
    </div>
  );
}
