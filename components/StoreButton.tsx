import { APP_STORE_URL } from '../site.config';

/** App Store button. A plain "Coming soon" placeholder until a link is set. */
export function StoreButton() {
  const live = typeof APP_STORE_URL === 'string' && APP_STORE_URL.startsWith('https://apps.apple.com/');
  const inner = (
    <>
      <span className="store-small">{live ? 'Download on the' : 'Coming soon to the'}</span>
      <span className="store-big">App Store</span>
    </>
  );
  return live ? (
    <a className="store" href={APP_STORE_URL!} rel="noopener noreferrer">{inner}</a>
  ) : (
    <span className="store soon" role="link" aria-disabled="true" aria-label="Coming soon to the App Store">{inner}</span>
  );
}
