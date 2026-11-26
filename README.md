# Cove

Landing page for [Cove](https://github.com/Lord-shaban/cove-app), a student-built campus social app. The website is published at [cove.lordlabs.tech](https://cove.lordlabs.tech).

## Develop

Run `node build.mjs` from the repository root with Node 20 or newer. Serve `dist/` locally with any static file server. English is available at `/` and Arabic at `/ar/`.

Cloudflare Pages runs `node build.mjs` and publishes `dist/`.

## Android archive

The manual Android workflow builds the pinned original Cove commit using Flutter 3.32.1. The Android archive and its SHA-256 checksum are available in [GitHub Releases](https://github.com/Lord-Labs/cove-website/releases). The original app's signing and Firebase configuration come from its source checkout. The gallery uses Arabic captures rendered from the original Flutter widgets with translated display text and synthetic campus and course data.

## Art and typography

The orbital and aurora WebP backgrounds are original artwork. The display headings were typeset using Thmanyah Display and exported as transparent WebPs in public/media/heading. The source font is excluded from the repository. When editing a display heading, update its artwork and heading-metrics.json alongside the accessible copy in content.mjs.
