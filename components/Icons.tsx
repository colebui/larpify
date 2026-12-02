type P = { size?: number; className?: string };
const base = (size = 20) => ({
  width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
  strokeWidth: 1.7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true,
});

export const LiveIcon = ({ size, className }: P) => (
  <svg {...base(size)} className={className}>
    <circle cx="12" cy="12" r="2.4" fill="currentColor" stroke="none" />
    <circle cx="12" cy="12" r="5.4" />
    <circle cx="12" cy="12" r="9.2" strokeDasharray="0.6 2.6" />
  </svg>
);
export const Sparkles = ({ size, className }: P) => (
  <svg {...base(size)} className={className}>
    <path d="M10 3.5l1.7 4.8 4.8 1.7-4.8 1.7L10 16.5l-1.7-4.8L3.5 10l4.8-1.7z" />
    <path d="M18 14.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" />
  </svg>
);
export const Download = ({ size, className }: P) => (
  <svg {...base(size)} className={className}>
    <path d="M12 3.5v10.5m0 0l-3.6-3.6M12 14l3.6-3.6" /><path d="M5 12.5v6a1.5 1.5 0 001.5 1.5h11a1.5 1.5 0 001.5-1.5v-6" />
  </svg>
);
export const PhotoStack = ({ size, className }: P) => (
  <svg {...base(size)} className={className}>
    <rect x="3" y="7" width="15" height="12" rx="2.2" /><path d="M6.5 4.5h12A2.5 2.5 0 0121 7v9" /><path d="M3.5 16l4-3.6 3.2 2.6 2.6-2 4.4 3.6" />
  </svg>
);
export const Folder = ({ size, className }: P) => (
  <svg {...base(size)} className={className}>
    <path d="M3.5 7A1.5 1.5 0 015 5.5h4l2 2.2h8A1.5 1.5 0 0120.5 9.200v8.300A1.5 1.5 0 0119 19H5a1.5 1.5 0 01-1.5-1.500z" />
  </svg>
);
export const Sliders = ({ size, className }: P) => (
  <svg {...base(size)} className={className}>
    <path d="M4 7h9m4 0h3M4 12h3m4 0h9M4 17h11m4 0h1" /><circle cx="15" cy="7" r="1.9" /><circle cx="9" cy="12" r="1.9" /><circle cx="17" cy="17" r="1.9" />
  </svg>
);
export const Lock = ({ size, className }: P) => (
  <svg {...base(size)} className={className}>
    <rect x="5" y="10.5" width="14" height="9.5" rx="2.2" /><path d="M8.5 10.500V8a3.5 3.5 0 017 0v2.5" />
  </svg>
);
export const Layers = ({ size, className }: P) => (
  <svg {...base(size)} className={className}>
    <path d="M12 3.500l8.5 4.5-8.5 4.500L3.5 8z" /><path d="M3.5 12.500l8.5 4.5 8.5-4.5" /><path d="M3.5 16.500L12 21l8.5-4.5" />
  </svg>
);
export const Pencil = ({ size, className }: P) => (
  <svg {...base(size)} className={className}>
    <path d="M4 20l1-4.500L16.5 4a1.8 1.8 0 012.6 0l.900.900a1.8 1.8 0 010 2.600L8.5 19z" /><path d="M14.5 6l3.5 3.5" />
  </svg>
);
export const Check = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><circle cx="12" cy="12" r="9" /><path d="M8 12.300l2.7 2.700L16 9.5" /></svg>
);
