# Classy Homes media upload map

Repository: muhabdul804-alt/Classy-homes-repo
Branch: implementation/remaining-website-pages

Extract the supplied public-media archive at the repository root. Keep the directory structure intact. The new De Rawlings homepage card image is already included in the updated archive.

## Included in the updated archive

- public/media/homepage/de-rawlings-property-card.webp — the supplied exterior photo, used by the De Rawlings featured card on the homepage.
- The existing homepage, properties, buyer, seller, brand and De Rawlings tour assets.

## De Rawlings development story clips

Upload three or four short MP4 clips using these exact names:

- public/media/de-rawlings/development-story-01.mp4
- public/media/de-rawlings/development-story-02.mp4
- public/media/de-rawlings/development-story-03.mp4
- public/media/de-rawlings/development-story-04.mp4

The page automatically detects which files exist and displays only available clips in a responsive gallery immediately before the Property Overview section. Use the numeric order to tell the story from early construction through completion. No single merged video is required.

## Neighbourhood amenity card images

The Location & Neighbourhood section has image slots for these six category cards:

- public/media/amenities/education.webp
- public/media/amenities/healthcare.webp
- public/media/amenities/shopping.webp
- public/media/amenities/recreation.webp
- public/media/amenities/hospitality.webp
- public/media/amenities/connectivity.webp

Use representative, properly licensed stock photography. These images illustrate amenity categories; they must not imply that a pictured business is one of the named local facilities. Keep each image landscape, ideally 16:9.

## Property feature card images

The feature accordion supports the following optional landscape images:

- public/media/features/solar-installation.webp
- public/media/features/smart-home-controls.webp
- public/media/features/automated-garage.webp
- public/media/features/kitchen.webp
- public/media/features/walk-in-closets.webp
- public/media/features/water-treatment.webp
- public/media/features/interior-finishes.webp
- public/media/features/flexible-living-spaces.webp
- public/media/features/furnishing-options.webp

Use authentic De Rawlings images where possible for actual property-specific installations. Do not use stock images in a way that could be mistaken for the actual installation or package contents. If a suitable authentic photo is not available, use a clearly illustrative stock image or leave that card without an image.

## Upload using GitHub Desktop

1. Clone/open the repository in GitHub Desktop and switch to implementation/remaining-website-pages.
2. Extract the updated archive at the repository root, preserving the public/media folders.
3. Copy the additional development clips and image files into the exact paths above when ready.
4. Review the changed/untracked files in GitHub Desktop. Confirm no unrelated files are included.
5. Commit with a descriptive message, then Push origin.
6. Confirm the files appear in GitHub under public/media and allow the branch CI checks to finish.

Do not upload the ZIP itself into public/. The archive is only a transfer package; the extracted files and folders belong in the repository.
