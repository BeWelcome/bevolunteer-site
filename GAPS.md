# What the old site was missing or got wrong

Found while importing bevolunteer.org (WordPress) on 2026-12-14. Fill these before going live.

## Needs a document or a decision

- [x] **Board after the GA 2026.** Taken from the Board's announcement of 2026-11-28 and checked against the member list (Julian's username is JulianAlemanAutostop). Confirm with the GA 2026 minutes when they are out.
- [ ] **GA 2026 minutes.** Not published yet.
- [ ] **Approved 2025–2026 documents.** The annual report, financial statement and 2026–2027 budget are the "for approval" versions. Replace with the approved ones, or remove the tag if they were approved as they are.
- [ ] **Board minutes after 2026-10-05.** The 12th meeting (November) and the meeting of 2026-12-14 are not uploaded. The date of the 11th meeting comes from its file name (`2026105`): check it.
- [ ] **Board minutes 2021–2024.** In the association's files, never published on the site. Publish them?
- [ ] **Founding date.** The old About page says "registered in Rennes since November 2006". The Journal officiel says: declared 2007-01-26 as "Hospitality Club Volunteers", renamed BeVolunteer 2007-09-06, seat now in Vitré. The new site says "since 2007".
- [ ] **Statutes.** The site has the 2017 statutes. Are they still current? The récépissé of the prefecture is not found anywhere.
- [ ] **Publication director** for the legal notice: the Executive, or a named person?

## Fixed in the new site

- The old Legal notice had a phone number (+49 211 ...) and "c/o" a person; both removed. Contact is the Board address.
- The old Board page linked Alex_W to thorgal67's profile.
- The old Legal notice described Akismet comments; the new site has no comments, cookies or analytics.
- Annual and financial report pages merged into one Reports page; the old URLs redirect.

## Languages

- English, French, Spanish and German for the main pages. The translations are drafts: a volunteer who speaks the language has to read them before going live. Then empty `draft` in `src/_data/i18n/<lang>.json`.
- Concept, History, Statutes and Rules are in English only. To translate one, add `src/<lang>/<page>.md` and its URL to `TRANSLATED` in `eleventy.config.js`.

## Photos

- Kept: 10 photos and logos, now in `src/assets/img/` (3.5 MB), shown as polaroids on the home page timeline and on their pages.
- Lost on the live site too (404): "First General Assembly, Brussels 2007" (`gallery/frank/ga_2007_brussels.jpg`) and "Volunteers enjoy hospitality and developing the BeWelcome project" (Flickr photo 2671462713). Anyone who has them, or a Flickr account with them, can add them back.
- The timeline (`src/_data/timeline.json`) stops in 2017 in the history text, plus 2026 from the annual report. Photos and events from 2018 to 2025 are welcome.

## Links that no longer work

26 links pointed to the old BeWelcome wiki, which now redirects to the login. They show as "on the BeWelcome wiki, login needed". If the wiki content still exists in the rox database, the old reports (2006–2011) and GA minutes (2007–2011, 2015–2017) can be exported to PDF and added.

## Before switching DNS

- [x] Copy the PDFs from `wp-content/uploads`: the 99 the site links to are in `src/wp-content/uploads/` at their old paths, so old links from elsewhere keep working. The other media files (images) were not linked.
- [x] Self-host the fonts (no Google Fonts request). Update the privacy text if it mentions Google Fonts.
- [x] Create the repo `BeWelcome/bevolunteer-site` and enable Pages (preview at bewelcome.github.io/bevolunteer-site).
- [x] Add `bevolunteer.org` as custom domain (Pages settings), then switch DNS in OpenTofu (sysadmins-infra).
- [ ] Retire the WordPress site after one month.

## Brand (guide received 2026-12-14)

- The BeVolunteer logo (`src/assets/logo/bevolunteer-*.svg`) is traced from page 13 of the brand guide: ask the design team for the original vector file and replace it.
- The official logo pack (`src/files/brand/BW-logos-2025.zip`) colours the orange logo #F89521; the guide names BW Orange #F37000. The site shows the #F37000 version. Ask the design team which is right and fix the pack if needed.
- Fonts are self-hosted (Signika, Noto Sans, OFL); no Google Fonts requests.
