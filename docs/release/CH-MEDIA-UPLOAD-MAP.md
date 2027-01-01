# Classy Homes media reconciliation

Repository: `muhabdul804-alt/Classy-homes-repo`  
Working branch: `implementation/remaining-website-pages`

## Verified committed public assets

The assets below are committed directly in `public/` (not in `public/media/`). Vite serves them from the site root. Source references URL-encode spaces and special characters.

| Public file | Current use |
|---|---|
| `Classy homes logo.jpeg` | Homepage/root Open Graph and Twitter image |
| `buyer page hero pic.jpeg` | Default Open Graph and Twitter image for all non-homepage pages |
| `seller page hero pic - Copy.jpeg` | Seller hero image asset |
| `homepage hero background vid.mp4` | Homepage background video |
| `homepage hero fall back pic.jpeg` | Homepage video fallback/poster |
| `Properties hero fallback image.jpeg` | Homepage De Rawlings property card |
| `Property tour video.mp4` | De Rawlings property tour and GDE hero video |
| `property tour video thumbnail .png` | Property tour poster |
| `CAPT-PERRY-AGADA-FOUNDER-CEO-OF-CLASSY.gif` | Founder media on homepage and About page |
| `automated-garage.jpeg` | Automated garage feature card |
| `solar-installation pic.png` | Solar installation feature card |
| `kitchen pic 2.png` | Kitchen feature card |
| `walk-in-closets pic.png` | Walk-in closets feature card |
| `water-treatment pic.png` | Water treatment feature card |
| `interior-finishes pic.png` | Interior finishes feature card |
| `flexible-living-spaces pic.png` | Flexible living spaces feature card |
| `furnishing-options pic.png` | Furnishing options feature card |
| `reviews-1.png` | Homepage review 1 screenshot |
| `reviews-2.png` | Homepage review 2 screenshot |
| `reviews-3(about page review).png` | Homepage review 3 and About review screenshot |

The feature card for Smart-home controls has no matching committed image and remains text-only. The three review screenshots are the three files currently present; the third is reused on the About page.

## De Rawlings overview gallery

The gallery is directly below the Property Overview section. It contains 18 owner-supplied Google Drive preview embeds in the original order:
- Items 1–5: development videos.
- Items 6–18: property photographs.

Four media cards appear per slide in a two-column grid. Each item is lazy-loaded and has a fullscreen action. Google Drive sharing must be set to **Anyone with the link — Viewer**. Preview/playback depends on Drive permissions, bandwidth and Google's embedding limits; these 18 files are not stored in the repository.

## Reconciliation notes

- All references previously pointing to nonexistent `/media/...` subdirectories for the committed assets have been redirected to their actual root-level public filenames.
- No assets were moved or renamed in GitHub; only source references and this map were reconciled.
- Preserve the exact root-level filenames unless the code references are updated in the same change.
