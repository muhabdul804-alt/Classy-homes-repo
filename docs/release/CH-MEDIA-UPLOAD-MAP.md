# Classy Homes media upload map

Repository: `muhabdul804-alt/Classy-homes-repo`  
Working branch: `implementation/remaining-website-pages`

Place files under `public/media/`. The paths below are the exact public paths referenced by the website. Do not upload a ZIP file into `public`; extract files into these folders.

## Existing site media

Upload the existing assets using these names:

- `homepage/homepage-hero.mp4` — muted looping homepage background video.
- `homepage/homepage-hero-fallback.webp` — poster/fallback for the homepage video.
- Optional: `brand/classy-homes-logo.webp` (the current page code does not require this asset; upload only if you want to use it in a future brand mark placement).
- `homepage/de-rawlings-property-card.webp` — use the exterior photograph supplied in chat. The website reference is ready, but the actual photo has not yet been committed to this repository.
- The GDE hero reuses the De Rawlings property-tour media listed below; no separate GDE video or fallback image is required.
- `de-rawlings/de-rawlings-tour.mp4`
- `de-rawlings/de-rawlings-tour-poster.webp`
- `buyer/buyer-hero.webp`
- `seller/seller-hero.webp`

## Shared GDE and De Rawlings hero media

The GDE (`/gde`) and De Rawlings property page (`/gde/de-rawlings`) both use the same authentic property-tour video and poster/fallback image:

- `de-rawlings/de-rawlings-tour.mp4`
- `de-rawlings/de-rawlings-tour-poster.webp`

The GDE uses the video as a muted, looping hero background with the poster as its fallback. The property page uses the same video in its controlled property-tour player. Upload these two files once; do not create duplicate GDE copies.

## De Rawlings overview gallery

The gallery is directly below the Property Overview section. It shows four media cards at a time in a fixed two-column grid, including on mobile. The first four items are videos; subsequent items are still photographs. Each card has its own controls and fullscreen action. The arrows below the grid move between groups of four.

Use these exact names and preserve the number order:

- `de-rawlings/overview-gallery1.mp4`
- `de-rawlings/overview-gallery2.mp4`
- `de-rawlings/overview-gallery3.mp4`
- `de-rawlings/overview-gallery4.mp4`
- `de-rawlings/overview-gallery5.webp`
- `de-rawlings/overview-gallery6.webp`
- Continue with `overview-gallery7.webp`, `overview-gallery8.webp`, and so on.

The gallery's initial four video slots are implemented. When the numbered images are uploaded, the media manifest in `src/pages/PropertyPage.tsx` will be extended to include them in sequence. No video merging is required.

## Property feature photographs

These are optional images for the nine expandable feature cards. Use authentic De Rawlings photographs wherever possible:

- `features/solar-installation.webp`
- `features/smart-home-controls.webp`
- `features/automated-garage.webp`
- `features/kitchen.webp`
- `features/walk-in-closets.webp`
- `features/water-treatment.webp`
- `features/interior-finishes.webp`
- `features/flexible-living-spaces.webp`
- `features/furnishing-options.webp`

The feature cards already hide missing image files cleanly. Avoid using stock photographs in a way that could be mistaken for the actual De Rawlings installation or package contents.

## Founder photograph

Use the same portrait on the homepage founder section and About page:

- `founder/perry-agada.webp`

The About page previously had no active founder-video component in the current implementation. The founder portrait is now the intended media treatment in both places.

## Google review screenshots

Use the supplied Google review screenshots:

- `reviews/home-review-01.webp`
- `reviews/home-review-02.webp`
- `reviews/home-review-03.webp`
- `reviews/about-review.webp`

The first three are displayed in the homepage review carousel alongside the corresponding review text. The About page uses the separately selected `about-review.webp` screenshot.

## Neighbourhood amenity images

No upload is required for the six neighbourhood category cards. They are now populated from Unsplash-hosted stock photographs:
- Education
- Healthcare
- Shopping
- Recreation
- Hospitality
- Connectivity

These are generic illustrative category images, not photographs or claims about the named nearby businesses. They can be replaced with locally relevant images later if desired.

## Leasing section navigation

The De Rawlings leasing section includes a third, text-style action labelled “View the property tour”. It returns visitors to the property hero/video at `#property-tour`.

## Upload approach

You can add the files together through GitHub Desktop or by uploading the extracted files to the repository's `public/media` folders. Preserve the exact filenames above. After the files are pushed, tell me that the upload is complete; I will reconcile the actual repository contents, extend the gallery manifest for every numbered image, verify each path and run the media/browser checks.

