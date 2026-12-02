# Larpify

The public promo page for Larpify, built with Next.js and exported as plain static files for GitHub Pages.

```sh
npm ci
npm run dev      # http://localhost:3000
npm run build    # writes the static site to out
```

- **App Store link:** set `APP_STORE_URL` in `site.config.ts`. While it is `null`, the buttons say "Coming soon".
- **Hero story:** the three pictures at the top (`components/Story.tsx`) use `public/story/before.jpg`, `after.jpg` and `live.mp4`. They are AI-generated examples, not photos of a real person. Replace those files to change them.
- **Screens:** the phones are drawn in code (`components/Phone.tsx`) to match the app, and the sample photo is an illustration (`components/Scene.tsx`). To use real screenshots, add the images to `public/` and render them inside `Phone`.
- **Hosting:** `.github/workflows/website.yml` builds on every pull request and publishes to GitHub Pages from `main`. Pages must be turned on once in the repository settings (Settings → Pages → Source: GitHub Actions).
- **Safety:** the site is static. It has no logins, forms, cookies, analytics or third-party scripts, and a Content Security Policy blocks anything loaded from other sites. Nothing from the backend or the app's configuration is included in it.
