import { Scene } from './Scene';
import { Download, Folder, LiveIcon, PhotoStack, Sliders, Sparkles } from './Icons';

export type Screen = 'empty' | 'imported' | 'ready';
type Props = { screen: Screen; id: string; palette?: 'dusk' | 'dawn' | 'ember'; label: string };

/** A drawn iPhone showing the real Larpify screens (text matches the app). */
export function Phone({ screen, id, palette = 'dusk', label }: Props) {
  return (
    <div className="phone" role="img" aria-label={label}>
      <div className="phone-island" />
      <div className="phone-screen" aria-hidden="true">
        <div className="app-bar">
          <span className="app-mark"><LiveIcon size={14} /> LARPIFY</span>
          <span className="app-round"><Sliders size={13} /></span>
        </div>
        <div className="app-title">Larpify</div>
        <div className="app-sub">Turn Photos Into Live Photos</div>

        <div className="app-preview">
          {screen === 'empty' ? (
            <div className="app-empty">
              <LiveIcon size={54} className="violet thin" />
              <strong>Still is just the beginning.</strong>
              <span>Choose a photo to find its motion.</span>
              <em>PNG · JPEG · WEBP · HEIC</em>
            </div>
          ) : (
            <Scene id={id} palette={palette} />
          )}
          <span className="app-chip top"><LiveIcon size={11} /> {screen === 'ready' ? 'LIVE' : 'ORIGINAL'}</span>
          {screen === 'ready' && <span className="app-chip bottom">Touch and hold to play</span>}
        </div>

        {screen === 'imported' && (
          <>
            <div className="app-field">Make the clouds drift slowly</div>
            <div className="app-cta"><Sparkles size={13} /> Animate photo</div>
          </>
        )}
        {screen === 'ready' && <div className="app-cta"><Download size={13} /> Save Live Photo</div>}
        <div className="app-row">
          <span><PhotoStack size={12} /> Photos</span>
          <span><Folder size={12} /> Files</span>
        </div>
      </div>
    </div>
  );
}
