'use client';

import { useEffect, useRef } from 'react';
import { LiveIcon } from './Icons';

const base = process.env.NEXT_PUBLIC_BASE_PATH || '';

const Arrow = () => (
  <li className="story-arrow" aria-hidden="true">
    <svg viewBox="0 0 48 24" width="48" height="24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12h40M33 3l10 9-10 9" />
    </svg>
  </li>
);

/** The three-step picture story: original photo, edited photo, Live Photo. */
export function Story() {
  const video = useRef<HTMLVideoElement>(null);

  // The clip loops silently. People who ask for reduced motion get a still.
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { v.pause(); return; }
    v.play().catch(() => {});
  }, []);

  return (
    <ol className="story">
      <li className="shot">
        <figure>
          <div className="frame">
            <img src={`${base}/story/before.jpg`} width={1280} height={720} alt="A surprised man posing in a parking lot in front of a beat-up beige Toyota Camry" />
          </div>
          <figcaption><span className="shot-n">1</span><span><strong>Your photo</strong>The real one. Camry and all.</span></figcaption>
        </figure>
      </li>
      <Arrow />
      <li className="shot">
        <figure>
          <div className="frame">
            <img src={`${base}/story/after.jpg`} width={1280} height={720} loading="lazy" alt="The same man in the same pose and place, but the car is now an orange Lamborghini" />
          </div>
          <figcaption><span className="shot-n">2</span><span><strong>The upgrade</strong>Same pose, same place. New car.</span></figcaption>
        </figure>
      </li>
      <Arrow />
      <li className="shot">
        <figure>
          <div className="frame live">
            <video ref={video} muted loop playsInline autoPlay preload="metadata" poster={`${base}/story/after.jpg`} width={1280} height={720}
              aria-label="The Lamborghini photo as a Live Photo: the man and the scene move slightly">
              <source src={`${base}/story/live.mp4`} type="video/mp4" />
            </video>
            <span className="live-badge"><LiveIcon size={14} /> LIVE</span>
          </div>
          <figcaption><span className="shot-n">3</span><span><strong>Now it moves</strong>A Live Photo, so it looks like you were there.</span></figcaption>
        </figure>
      </li>
    </ol>
  );
}
