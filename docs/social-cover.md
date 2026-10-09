# Shared-link cover

The 9 October 2026 cover uses the existing `public/hero/hero-poster-stable.jpg`
image: a contemporary villa, infinity pool and sea views in evening light.
It is copied unchanged to `public/og-villa-20261009.jpg` (1920 × 1080 JPEG).
The brighter architecture image replaces the night-time plot in shared links.

`index.html` references the same versioned URL in Open Graph, Twitter cards and
business structured data. Keep the declared dimensions and alternative text in
sync with the image. Give future covers a new filename; social apps may retain
previously generated link previews until they fetch the page again.

Publication changes only the cover and `index.html`. The previous production
HTML is backed up in `~/stoari-releases/20261009-social-cover/before-index.html`.
The previous `og.jpg` remains available for cached links and rollback.
