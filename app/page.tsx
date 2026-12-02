import { Check, Layers, LiveIcon, Lock, Pencil, PhotoStack } from '../components/Icons';
import { Phone } from '../components/Phone';
import { Story } from '../components/Story';
import { StoreButton } from '../components/StoreButton';

const steps = [
  { screen: 'empty', palette: 'dusk', title: 'Choose a photo', body: 'Pick any picture from Photos or Files. PNG, JPEG, WebP and HEIC all work.' },
  { screen: 'imported', palette: 'dawn', title: 'Tap Animate', body: 'Describe the motion you want, or leave it blank and let Larpify find it.' },
  { screen: 'ready', palette: 'ember', title: 'Save it as a Live Photo', body: 'Touch and hold to preview, then save. It shows up in Photos with the LIVE badge.' },
] as const;

const features = [
  { icon: LiveIcon, title: 'A real Live Photo', body: 'Larpify builds the same still and motion pair your iPhone camera makes, so Photos treats it like any other Live Photo.', wide: true },
  { icon: Layers, title: 'Your original stays intact', body: 'The photo you picked becomes the still frame, saved in high quality HEIC. You can also save just the still.' },
  { icon: Pencil, title: 'Direct the motion', body: 'Add a short note like “make the water ripple” to steer how the photo comes alive.' },
  { icon: PhotoStack, title: 'Works with what you have', body: 'Old screenshots, downloads, scans and camera shots. If it is an image, it can move.' },
  { icon: Lock, title: 'Careful with your library', body: 'Larpify only sees the photo you pick and can only add to your library. A photo leaves your iPhone only when you tap Animate.', wide: true },
];

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="nav">
        <div className="wrap nav-in">
          <span className="brand"><LiveIcon size={20} className="violet" /> Larpify</span>
          <span className="pill">Coming soon</span>
        </div>
      </header>

      <main id="main">
        <section className="hero wrap">
          <p className="eyebrow">For iPhone</p>
          <h1>Fake it till<br />it moves.</h1>
          <p className="lede">Larpify turns any photo into a Live Photo. It moves when you hold it, so it looks like you were really there.</p>
          <StoreButton />
          <Story />
          <p className="fine center">Example images and motion are AI-generated.</p>
        </section>

        <section className="wrap section" aria-labelledby="how">
          <p className="eyebrow center">How it works</p>
          <h2 id="how" className="center">Three taps from still to moving.</h2>
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s.title} className="step">
                <Phone screen={s.screen} palette={s.palette} id={`step${i}`} label={`Larpify screen for step ${i + 1}: ${s.title}`} />
                <span className="step-n">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="wrap section" aria-labelledby="why">
          <p className="eyebrow center">Why Larpify</p>
          <h2 id="why" className="center">Made to feel like it was always there.</h2>
          <ul className="grid">
            {features.map(({ icon: Icon, title, body, wide }) => (
              <li key={title} className={wide ? 'card wide' : 'card'}>
                <span className="card-icon"><Icon size={22} /></span>
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ul>
          <p className="fine center"><Check size={15} /> Motion is AI-generated and may differ from the original scene.</p>
        </section>

        <section className="wrap section cta" aria-labelledby="get">
          <LiveIcon size={56} className="violet thin" />
          <h2 id="get">Bring your photos to life.</h2>
          <p className="lede">Larpify is on its way to the App Store.</p>
          <StoreButton />
        </section>
      </main>

      <footer className="wrap footer">
        <p>© 2026 Larpify. Phone screens on this page are illustrations of the app.</p>
        <p>Larpify is not affiliated with Apple Inc. iPhone, Live Photos and App Store are trademarks of Apple Inc.</p>
      </footer>
    </>
  );
}
