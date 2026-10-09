# Shared-link cover

The 9 October 2026 cover uses the existing `public/hero/hero-poster-stable.jpg`
image: a contemporary villa, infinity pool and sea views in evening light.
The initial cover is preserved at `public/og-villa-20261009.jpg`.
The current cover, `public/og-villa-logo-20261009.jpg` (1600 × 900 JPEG),
adds the white STOARI logo at the bottom right, as requested by the owner.
It was edited with the built-in imagegen tool using that photo and
`public/logo/lockup-280.png` as inputs, then encoded as a web JPEG.
The brighter architecture image replaces the night-time plot in shared links.

`index.html` references the same versioned URL in Open Graph, Twitter cards and
business structured data. Keep the declared dimensions and alternative text in
sync with the image. Give future covers a new filename; social apps may retain
previously generated link previews until they fetch the page again.

Publication changes only the cover and `index.html`. The previous production
HTML is backed up in `~/stoari-releases/20261009-social-cover/before-index.html`.
The previous `og.jpg` remains available for cached links and rollback.
The logo update's HTML backup is stored separately at
`~/stoari-releases/20261009-social-cover-logo/before-index.html`.

## Image edit prompt

Use case: compositing. Asset type: STOARI website shared-link cover. Input image 1 is the edit target: the existing villa photograph. Input image 2 is the official white STOARI logo on transparent background, a supporting insert. Add exactly that white logo, including its rectangular mark and the word STOARI, in the bottom-right corner over the dark vegetation, with about 5% right and bottom margins. Logo lockup width about 27% of the cover width, elegant, sharp and legible at link-preview sizes. Preserve the logo geometry, spacing and typography exactly; preserve the transparent areas. Keep the villa photograph, framing, architecture, pool, sea, vegetation, warm colors and lighting unchanged. Do not redraw the photo, do not change architecture, do not add any other text, borders or graphical elements. Keep the same 16:9 landscape aspect ratio. The only change is the official logo overlay. Opaque final photo background.
