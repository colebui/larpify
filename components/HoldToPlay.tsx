'use client';

import { useCallback, useState } from 'react';

/**
 * Wraps a phone so that pressing and holding (or holding Space/Enter) plays
 * the sample photo's motion, the way a Live Photo plays on an iPhone.
 */
export function HoldToPlay({ children }: { children: React.ReactNode }) {
  const [playing, setPlaying] = useState(false);
  const start = useCallback(() => setPlaying(true), []);
  const stop = useCallback(() => setPlaying(false), []);
  const isHoldKey = (key: string) => key === ' ' || key === 'Enter';

  return (
    <div
      className="hold"
      data-playing={playing}
      role="button"
      tabIndex={0}
      aria-pressed={playing}
      aria-label="Sample Live Photo. Press and hold to play its motion."
      onPointerDown={start}
      onPointerUp={stop}
      onPointerLeave={stop}
      onPointerCancel={stop}
      onBlur={stop}
      onContextMenu={(e) => e.preventDefault()}
      onKeyDown={(e) => { if (isHoldKey(e.key)) { e.preventDefault(); start(); } }}
      onKeyUp={(e) => { if (isHoldKey(e.key)) stop(); }}
    >
      {children}
    </div>
  );
}
