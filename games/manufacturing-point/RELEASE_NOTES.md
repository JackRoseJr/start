# Manufacturing Point 2.0

Produced by Jack Orville Rose Jr.

- **Shift Boss**, a new hands-on mode with 12 career shifts, a shift of the day, 245 playable plants, upgrades, keyboard, touch and controller play.
- Single-plant campuses: the ground is no longer cut away under empty lots, which caused white slabs and glare. Neighbouring factories now fill those lots.
- Softer glow, so High and Ultra no longer wash out.
- Graphics level picked for the computer, with an automatic step down if it runs slowly.
- New start screen. Simulator menus show one group of tabs at a time, and view settings fold away.
- The 3D part library ships with the game as plain compressed files.

---

# Manufacturing Point Plant Simulator — Release 1.0

Official Release 1. Produced by Jack Orville Rose Jr.
Released 4 December 2026 · build 2026-12-04-r40 · git tag v1.0.0

## What Release 1.0 contains
- A 3D industrial campus of 257 sites and over 2,200 stations, playable as the Master Campus or as single-plant campuses, with Simulator, Tycoon, Quality University and Lessons Learned modes.
- Fourteen main plants (P1–P14) upgraded to four levels (basement, ground, mezzanine, roof deck) with second stairs, utility and laboratory stations, and extra route steps.
- Corporate HQ and Sales Office upgraded with new office stations.
- Quality University: four Quality & Safety courses for each of P1–P14, HQ and the Sales Office, each with a source-check record (P*_CONTENT_VERIFICATION.md, HQ_ and SO_CONTENT_VERIFICATION.md).
- 150 player-facing improvements (see IMPROVEMENTS.md): search, station tool bar, progress and badges, practice games and daily challenge, glossary, unit converter, indexes, extra settings, accessibility work, diagnostics and install support.
- Works offline after the first visit (service worker) and can be installed from the browser.

## Changes since build r39
### Added
- Release 1.0 label in the header, footer, Diagnostics and page metadata, with the producer credit.
- RELEASE_NOTES.md (this file) and git tag v1.0.0.
### Fixed
- manifest.json and icon.svg are now in the offline cache list.

## Known limits
- Training simulation only: it is not an OSHA, ISO or accreditation certification, and a qualified person has not reviewed the course content.
- Not tested on real phones, with screen readers, or in print; tested in headless Chrome only.
- The intermittent "Cannot read properties of null (reading 'trim')" error first seen during P8 testing is still unexplained.
- The station tool bar sits partly behind the floating Hide UI / Arrange / Layout buttons on small phone screens.

---

# Release 1.0.1 — build 2026-12-04-r41
### Added
- Start screen shows the exact date and time the app was last updated, bottom right, in 8 pt type, in the viewer's own time zone (hover shows UTC and the build). The time is stamped automatically each time a release is built.
