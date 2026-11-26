# Cove

Landing page for [Cove](https://github.com/Lord-shaban/cove-app), a student-built campus social app. The website is published at [cove.lordlabs.tech](https://cove.lordlabs.tech).

## Develop

Run `node build.mjs` from the repository root with Node 20 or newer. Serve `dist/` locally with any static file server. English is available at `/` and Arabic at `/ar/`.

Cloudflare Pages runs `node build.mjs` and publishes `dist/`.

## Android archive

The manual Android workflow builds the pinned original Cove commit using Flutter 3.32.1. The Android archive and its SHA-256 checksum are available in [GitHub Releases](https://github.com/Lord-Labs/cove-website/releases). The original app's signing and Firebase configuration come from its source checkout. App screens on this site were rendered from original Flutter widgets, with sample course data in the GPA calculator.
