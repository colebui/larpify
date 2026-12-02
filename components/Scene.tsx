/**
 * Illustrated sample photo, drawn in SVG so the site ships no third-party
 * images. It moves when an ancestor has data-playing="true".
 */
type Palette = { sky: [string, string, string]; sun: string; far: string; near: string; water: [string, string] };

const palettes: Record<string, Palette> = {
  dusk: { sky: ['#2a1f5c', '#b0508f', '#ffb37a'], sun: '#ffe2b0', far: '#5a3d86', near: '#2b1d4d', water: ['#c2648f', '#241a47'] },
  dawn: { sky: ['#1d3f6e', '#5f9fc4', '#ffd9b0'], sun: '#fff3d6', far: '#3f6b93', near: '#1c3553', water: ['#7fb2cf', '#152a44'] },
  ember: { sky: ['#3a1230', '#c9483f', '#ffc56b'], sun: '#fff0c2', far: '#7a2f45', near: '#3b1530', water: ['#d9684c', '#2a0f26'] },
};

export function Scene({ palette = 'dusk', id }: { palette?: keyof typeof palettes; id: string }) {
  const p = palettes[palette];
  return (
    <svg className="scene" viewBox="0 0 300 380" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Sample photo of a lake at sunset">
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.sky[0]} /><stop offset="0.62" stopColor={p.sky[1]} /><stop offset="1" stopColor={p.sky[2]} />
        </linearGradient>
        <linearGradient id={`${id}-water`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.water[0]} /><stop offset="1" stopColor={p.water[1]} />
        </linearGradient>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0" stopColor={p.sun} stopOpacity="0.9" /><stop offset="1" stopColor={p.sun} stopOpacity="0" />
        </radialGradient>
      </defs>
      <g className="scene-zoom">
        <rect width="300" height="250" fill={`url(#${id}-sky)`} />
        <circle className="scene-glow" cx="188" cy="196" r="78" fill={`url(#${id}-glow)`} />
        <circle cx="188" cy="196" r="24" fill={p.sun} />
        <g className="scene-clouds" fill="#fff" opacity="0.5">
          <ellipse cx="62" cy="70" rx="44" ry="9" /><ellipse cx="92" cy="62" rx="30" ry="8" />
          <ellipse cx="238" cy="112" rx="38" ry="7" /><ellipse cx="214" cy="106" rx="22" ry="6" />
        </g>
        <g className="scene-clouds slow" fill="#fff" opacity="0.28">
          <ellipse cx="170" cy="38" rx="56" ry="8" /><ellipse cx="20" cy="132" rx="40" ry="6" />
        </g>
        <path d="M0 232 L48 168 L86 206 L132 150 L178 212 L226 172 L300 228 L300 250 L0 250Z" fill={p.far} />
        <path d="M0 250 L0 214 L40 232 L92 196 L128 236 L176 222 L232 240 L300 204 L300 250Z" fill={p.near} />
        <rect y="248" width="300" height="132" fill={`url(#${id}-water)`} />
        <g className="scene-shimmer" stroke={p.sun} strokeLinecap="round" opacity="0.75">
          <path d="M166 262h44" strokeWidth="3" /><path d="M156 278h62" strokeWidth="2.6" /><path d="M172 294h34" strokeWidth="2.4" />
          <path d="M150 312h72" strokeWidth="2" /><path d="M168 330h40" strokeWidth="1.8" /><path d="M158 350h58" strokeWidth="1.6" />
        </g>
        <g className="scene-boat">
          <path d="M66 300h44l-7 10H73z" fill="#16102b" />
          <path d="M89 262v36" stroke="#16102b" strokeWidth="2" />
          <path d="M91 264l20 30H91z" fill="#fff" opacity="0.92" /><path d="M87 272l-14 22h14z" fill="#fff" opacity="0.7" />
        </g>
      </g>
    </svg>
  );
}
