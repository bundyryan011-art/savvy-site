# Provenance of images on this site

Recorded 30 November 2026 (America/Denver). Ryan said the card art was made in-house. Karen decided to keep it. Per Ryan, every image below was made by the Savvy team for Savvy. None of these files is a stock photograph or a licensed third-party illustration.

## savvy-card.png

- **What it is:** The Savvy card face (black rounded card, neon-tube S, metallic chip, neon SAVVY wordmark).
- **Source:** `/workspace/savvy/brand/savvy-card.jpg`, supplied to the build as Sara's final card; cropped with Pillow to 825×496 (transcript bc-d718c186 line 1019). How the source image was created is not recorded; Ryan confirmed on 30 November 2026 that the Savvy team made it, and Karen approved keeping it.
- **Crop:** box (228, 102, 1053, 598) of the 1280×720 JPG. The RGB pixels of that crop match this PNG exactly; the PNG also has transparent rounded corners. SHA-256 `ed4499232357989a48e8f067178ec0cdaf8f18f447973920252574d3245a4b02` (same bytes as the app asset `/workspace/savvy-app/assets/images/savvy-card.png`).
- **Third-party parts:** None recorded for this crop. A short-lived Pillow/Inter drawing of the card (transcript line 803) was replaced by this crop at line 1019 and is not this file.

## logo-128.png, logo-256.png

- **What they are:** The neon-tube S mark with a floor reflection, for the site header.
- **Source:** `brand/savvy-logo-square.png`; creation method not recorded; Ryan confirmed in-house. The same art, with alpha, is `/workspace/savvy/site/logo.png`. Resized for this site with Pillow on 30 November 2026.
- **Third-party parts:** Unknown. Nothing in the record shows how the source mark was made.

## favicon-32.png, favicon-48.png, apple-touch-icon.png, icon-192.png, icon-512.png

- **What they are:** Square black icons of the same S mark, for the favicon, Apple touch icon, and app-icon sizes.
- **Source:** `/workspace/savvy/site/logo.png` (the same unrecorded mark as `brand/savvy-logo-square.png`), fitted on a black square with Pillow on 30 November 2026.
- **Third-party parts:** Unknown, same as the source logo.

## og.png

- **What it is:** The 1200×630 Open Graph image: the site S and its reflection on a black field with a soft green bloom.
- **Source:** `/workspace/savvy/site/logo.png`. Near-black pixels were made transparent so the S tile would not show a square edge, then the mark was composited onto a drawn bloom.
- **Made by:** The Savvy team, for this site, on 30 November 2026, from the source logo whose creation method is not recorded.
- **Tool:** Python and Pillow. This revision has no typeset headline.
- **Third-party parts:** None found in this revision. An earlier staging pass (same day, later replaced) had set the headline in Inter (SIL Open Font License 1.1). That typesetting is not in this file.

## Note on Inter (not used on this site)

The app file `/workspace/savvy-app/assets/images/icon.png` was drawn with Inter Bold (SIL Open Font License 1.1; transcript bc-d718c186 lines 163–166). That icon is not used on this site. Inter's OFL conditions do not require a license file for documents made with the font, only if the font file itself is shipped. This site uses system fonts and does not ship an Inter file.
