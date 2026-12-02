# Larpify

**Turn any photo into a Live Photo.**

Larpify is an iPhone app that takes a still image (a PNG, JPEG, WebP or HEIC) and brings it to life as a real Apple Live Photo. You pick a photo, optionally describe the motion you want, and an AI video model generates a couple of seconds of subtle movement that stays faithful to the original. The app then assembles the still and the motion into a genuine Live Photo pair on the iPhone, so it plays with a long press and shows the LIVE badge in Photos like one taken with the camera.

**Website:** [colebui.github.io/larpify](https://colebui.github.io/larpify/) · App Store: coming soon

[![The Larpify website: a photo with a beat-up car, the same photo with a Lamborghini, then that photo as a moving Live Photo](docs/screenshot.jpg)](https://colebui.github.io/larpify/)

> **About this repository:** this public repo contains only the promotional website above. The iOS app and its backend live in a separate **private** repository. This README describes how they work and what they're built with.

---

## How it works

```
 iPhone app                       Backend (Google Cloud Run)              AI video model
 ──────────                       ──────────────────────────              ──────────────
 1. Pick a photo
 2. Keep the original as a
    high-quality HEIC still
 3. Upload a small resized   ──▶  4. Verify the upload, queue a job  ──▶  5. Generate ~2 s of
    JPEG reference                                                        motion from the
                                                                          reference image
                             ◀──  6. Store the result briefly,       ◀──
                                     hand back a short-lived link
 7. Download and verify the clip
 8. Build the Live Photo pair:
    HEIC still + silent MOV with
    matching identifiers
 9. Validate it with Apple's
    PHLivePhoto, then save to Photos
```

1. **Import.** You choose a photo from Photos or Files. The app reads the first frame, applies orientation, normalises colour, and keeps the original locally as a full-resolution HEIC still. Only a resized JPEG reference (up to 1280×720) ever leaves the phone, and only when you tap Animate.
2. **Upload.** The app asks the backend to reserve a job, then uploads the reference straight to temporary cloud storage. The backend checks the size, type and checksum before queueing the work.
3. **Generate.** A worker sends the reference and your optional motion note to an AI video model and asks for about two seconds of small, natural motion with a fixed camera, keeping the composition and faces unchanged.
4. **Download.** The app polls for the result, downloads it through a short-lived signed link, checks its size and SHA-256, and tells the backend it's received so the media can be deleted.
5. **Assemble.** On the iPhone, the app keeps up to three seconds of the clip, removes audio, crops away padding, and writes an H.264 MOV. It stamps the HEIC and the MOV with the same content identifier and adds the timed metadata track Apple uses to anchor the still frame.
6. **Validate and save.** Apple's own `PHLivePhoto` API has to accept the pair before you can preview or save it. Saving uses add-only Photos permission, so the app never reads your library.

## Built with

**iOS app**
- Swift and SwiftUI, targeting iOS 26
- AVFoundation for video decoding, cropping and H.264 MOV writing
- ImageIO for HEIC encoding and metadata
- Photos and PhotosUI (`PHLivePhoto`, `PhotosPicker`, add-only library access)
- Keychain for the device token
- XCTest unit and UI tests

**Backend** (private repository)
- Node.js 24 with TypeScript and Fastify
- Google Cloud Run: a public API service plus a private worker service
- Cloud Firestore for job state and usage records (no image data)
- Cloud Storage for temporary media, with resumable uploads and signed download links
- Cloud Tasks and Cloud Scheduler for queued generation and cleanup
- Secret Manager for credentials
- Google's Gemini video model for motion generation
- `sharp` for server-side image validation
- Node's built-in test runner, with a Firestore emulator test

**Website** (this repository)
- Next.js and React with TypeScript, exported as a static site
- Plain CSS, with no UI framework or web fonts
- GitHub Actions and GitHub Pages for build and hosting

## Privacy and security

- **Your photos stay on your phone.** Originals and finished Live Photos are kept on the device. Only a resized reference image is uploaded, and only when you tap Animate.
- **Short-lived media.** The backend deletes uploads after handing them to the model, and deletes results once the app confirms the download, or after one hour at most.
- **No accounts.** Each device gets a personal token that is stored as a hash on the server and can be revoked.
- **Keys stay on the server.** The AI provider's API key lives in Secret Manager and is never in the app.
- **Honest about motion.** Movement is AI-generated and can differ from what really happened. Larpify does not claim to recover real camera motion.

## The website

The page is a static Next.js export with no logins, forms, cookies, analytics or third-party requests. A Content Security Policy blocks anything loaded from other sites. The example images and clip in the hero are AI-generated and are not photos of a real person.

```sh
npm ci
npm run dev      # http://localhost:3000
npm run build    # writes the static site to out/
```

- **App Store link:** set `APP_STORE_URL` in `site.config.ts`. While it's `null`, the buttons say "Coming soon".
- **Hero story:** `components/Story.tsx` shows `public/story/before.jpg`, `after.jpg` and `live.mp4`. Replace those files to change it.
- **Phone mockups:** drawn in code in `components/Phone.tsx` and `components/Scene.tsx`.
- **Deploys:** `.github/workflows/website.yml` builds every pull request and publishes to GitHub Pages on each push to `main`.

## License

All rights reserved. The source is published so people can see how the site is built. It is not licensed for reuse.
