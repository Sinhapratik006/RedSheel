# The media edition builds on v2.

The approved version is committed as `6fa902b` on `feat/parallax-experience`. The annotated `v2` tag preserves that commit. The `feat/rich-media-v3` branch starts from the same commit and contains the media additions. Neither branch nor tag has been pushed.

## The new assets support the existing story.

The homepage gains a large messaging film paired with a café photograph and an original conversation graphic. The film, photo, and graphic move at different speeds using the existing parallax system. A framed notebook photograph supports the services section. A second film with an orbiting arrow graphic follows the process on both the home and services pages.

The original hero sculpture, pinned architectural photograph, services, pricing, results, and booking flow remain. The new copy describes the agency’s approach without adding business metrics or client claims. Stock people are not presented as the team or as clients. The strategy film caption identifies its footage as illustrative.

## The films load only when needed.

Both films are local H.264 MP4 files at 1280 × 720 and 24 fps. Their combined size is approximately 1.2 MiB. Their lengths are 9 and 10 seconds. They have no audio streams. First-frame JPEG posters render before JavaScript and remain when playback is unavailable.

The shared component delays attaching video sources until the film approaches the viewport and playback is allowed. It pauses off screen and when the document becomes hidden. Reduced motion, Save-Data, and 2G connections default to posters. A visitor can still choose to play. A live preference change resets that choice and applies the new preference. A browser autoplay rejection leaves the play button available. A network error leaves a still image and a short status message.

The controls appear after the viewport observer starts. A page without JavaScript therefore displays the content and poster without presenting a dead playback control.

## The checks cover the old paths and the new media.

The production build passes. Route checks cover the home, services, results, and contact pages at widths of 320, 390, 768, and 1440 pixels. Interaction checks cover the campaign carousel, service and FAQ accordions, saved theme, mobile navigation, pricing handoff, calendar loading, audit handoff, and reduced motion. No real booking was submitted.

The saved report records the automated accessibility scans, media checks, responsive geometry, and runtime errors. Screenshots record the desktop and phone compositions. These checks ran in Chromium; physical iOS and Android devices were not tested. Third-party sources and licenses are listed in `ASSETS.md`.
