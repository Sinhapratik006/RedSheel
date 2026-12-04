# RedSheel design system

RedSheel is a community marketing agency for Reddit and X, with supporting work across Hacker News, Discord, and LinkedIn. The site should make visitors remember that RedSheel earns a place in the conversations where people decide what to buy.

## The brand keeps its warmth.

The existing logo, cream surfaces, roasted brown, and coral accent remain. Bricolage Grotesque gives headings an expressive geometric shape, Instrument Sans handles body copy and controls, and JetBrains Mono marks small labels. New visitors see the light theme; returning visitors keep their saved light or dark preference.

| Role                                 | Light theme | Dark theme |
| ------------------------------------ | ----------- | ---------- |
| The page uses these colors.          | `#f5efe4`   | `#17120f`  |
| The surface uses these colors.       | `#fff9f1`   | `#241c16`  |
| Primary text uses these colors.      | `#241913`   | `#fff7ec`  |
| Secondary text uses these colors.    | `#6e5f53`   | `#c0ac99`  |
| Small accent text uses these colors. | `#b6293a`   | `#ff7b84`  |
| The brand accent stays the same.     | `#f34451`   | `#f34451`  |

The darker accent text is separate from the bright brand fill to keep small text readable. Coral buttons use dark text. The opportunity section and footer stay brown in both themes, and the closing invitation stays coral.

## The layout gives the story room.

The desktop container stops at 1280px. It uses 56px side gutters at normal desktop widths, 24px on tablets, and 20px on phones. Headings use Bricolage Grotesque with open enough spacing to read at large sizes. Coral words carry emphasis without synthetic italics. Thin solid rules organize content; dashed rules mark selected section breaks. Cards have restrained corners. A few large compositions replace the old repeated bento grids.

The homepage follows this order: the core offer, platform coverage, the worked thread example, the long view of a useful reply, campaign results, services, a sculptural brand statement, the delivery process, pricing, common questions, and the invitation to talk. The services, results, and contact routes continue the same visual system.

## Motion explains the work.

The hero sculpture, drawn path, and conversation cards move at different speeds as the page scrolls. The worked thread example pins on larger screens while its connector draws between layers. The terrain scene pins while its clay layers, line, and labels move at different speeds. Result-panel artwork and metrics move independently. The services sculpture scrolls beside the work list. The paper corridor zooms while its headline moves independently. The process introduction stays visible beside the steps, with a route that draws as visitors scroll. The closing call to action moves over a drawn field.

The browser keeps native scrolling. Buttons, logos, and navigation links do not jump on hover. Text remains readable throughout the story. On phones, the opportunity section becomes a normal vertical sequence. Reduced-motion preferences remove parallax, pinning, and entry animations. Content remains visible if JavaScript fails.

## Business content has one source.

`src/lib/content.js` holds services, campaign outcomes, plan prices and features, process steps, FAQs, and team contacts. Figures come from the original website. The redesign does not establish their provenance or guarantee comparable outcomes for new clients.

The hero conversation is labeled as an example. It is not presented as a client endorsement. Team initials are typographic artwork, not invented portraits. The results artwork uses the supplied figures without inventing chart data.

## Conversion paths stay clear.

The main call to action opens `/contact`. Plan links include a query parameter so the contact page can acknowledge the selected plan. The calendar loads after the visitor chooses to open it. A direct Cal.com link remains available if the embed fails. The audit form validates an email address and passes it to the configured calendar; it does not pretend to send an email or save a lead.

Use `NEXT_PUBLIC_CAL_LINK` to set the booking event. The existing fallback remains `redsheel/30min`.

## Future changes require practical checks.

Run `npm run build`. Check the four routes at phone, tablet, and desktop widths. Check light and dark themes, keyboard focus, the mobile menu, the carousel, both accordions, pricing links, and calendar handoffs. Test reduced motion. Keep links to licensed asset sources in `docs/ASSETS.md`.

## The parallax version adds another level of depth.

The `feat/parallax-experience` branch builds on the approved redesign in `feat/premium-redesign`. The new version keeps the business content and adds stronger motion across the site.

`Parallax` measures an untransformed outer anchor and moves its inner `.depth-layer`. This keeps transforms from changing the position used to measure scroll progress. It supports vertical and horizontal travel, rotation, and scale. The shared `useMotionScale` hook responds to viewport and reduced-motion changes without a page reload.

Desktop motion runs at full strength only when the viewport is at least 901px wide and 650px high. Smaller or shorter viewports use one fifth of the travel. Reduced-motion mode uses no travel. CSS removes both pinned sections on small or short viewports and in reduced-motion mode.

The hero now separates the headline, sculpture, orbit rings, and two conversation cards into distinct layers. Section headings move independently of their labels. Result figures and their rings move at different speeds. Process rows drift alternately, pricing columns counter-move, and the footer wordmark moves within its own frame. The closing headline and invitation move separately.

Two oversized text ribbons travel in opposite directions as the visitor scrolls. They are decorative and hidden from assistive technology. The photographic section now pins below the header, opens from an inset frame, zooms and rotates the photograph, and moves each headline line independently. Its opening frame leaves enough space for every headline glyph.

The new motion uses the existing Framer Motion dependency. It adds no video downloads, wheel listeners, or custom scroll engine. Interactive controls retain their keyboard behavior and the page keeps native scrolling.

## The media edition adds human context.

The approved parallax version remains at the annotated `v2` tag. `feat/rich-media-v3` adds an editorial composition after the platform strip, with a messaging film, a café photograph, and an original conversation graphic. The services aside gains a framed notebook photograph. A second film follows the process rows on the home and services pages.

Both films use the shared `MediaFilm` component. Posters render before JavaScript. Video sources attach only near the viewport when automatic playback is allowed, or after an explicit play request. Reduced motion, Save-Data, and 2G connections default to still images. Films pause off screen and when the document is hidden. A visitor’s pause choice persists while the component remains mounted. Playback errors leave the poster visible. Every film has a labeled play/pause button, and all footage is silent.

The new composition inherits the existing motion scale, theme variables, and typography. Photo frames move in opposite directions on desktop and use smaller travel on phones. The new SVG/CSS graphics represent conversation and creative direction without inventing campaign data. Asset sources and licenses are recorded in `docs/ASSETS.md`.

## The editorial version replaces generic stock scenes with a worked example.

The `v3` tag preserves the approved media edition. The `v4` tag preserves the `feat/scroll-graphic-editorial` branch, which replaces the stock collage and the separate trust section with `ThreadStudy`. The planning film and notebook image are removed. The warm palette, original logo, hero sculpture, architectural photograph, and existing conversion paths remain in that tag.

The new thread section uses a brown background and cream paper layers. A question, a practical reply, and a coral website panel move at different speeds while an SVG connector draws between them. A spring smooths changes in scroll position. The three explanations remain visible throughout; the active chapter changes only at the section boundaries between thirds.

The composition pins only above 1100px width and at least 1000px height, when reduced motion is off. Smaller viewports keep native document flow. Scroll progress uses the appropriate offsets for each layout. Reduced motion removes pinning and layer transforms. The full example renders without JavaScript. The example contains no invented client identity, vote count, or performance claim.

The copy pass covers all four routes, shared sections, and metadata. Headlines name the work or lead with supplied results. `docs/COPY-AUDIT-V4.md` records the before-and-after passages. Service scope, plan features and prices, result figures, and team records were compared with v3 and remain unchanged.

## The V5 pass makes the artwork and type more coherent.

The `v5` tag uses Outfit for headings and Manrope for body copy. JetBrains Mono still marks labels. The geometric headings draw from the scale and simplicity of [Midcentury](https://www.midcentury.xyz/), while RedSheel keeps its own logo, cream, brown, and coral palette.

`SignalTerrain` adds an original paper-and-clay landscape between the worked thread and the results. On large screens, its stage pins while the image, heading, labels, and drawn route move at separate scroll rates. On small screens and with reduced motion, the full scene stays in the document flow. `BrandMoment` now uses an original paper corridor instead of the unrelated staircase photograph. The rest of the business copy, result figures, prices, and booking paths remain the same.

## The V6 pass extends the visual language across the page.

The `feat/immersive-art-direction-v6` branch replaces the glossy chat bubble with an isolated paper sculpture and adds an asymmetric drawn route behind it. Three paper-and-clay material studies replace the plain rings behind campaign results. A fourth sculpture anchors the services list on desktop and mobile. The process section adds a scroll-drawn four-stage route, while the closing invitation gains a moving vector field. The pricing tiers show one, two, or three paper-like marks to make their scope visible without changing plan content. The services, results, and contact routes open with separate parallax art using the same local images.

Shared parallax now eases toward scroll position with a spring. Native scrolling, reduced-motion fallbacks, direct links, prices, result figures, and the original logo remain. All new images are local WebP files with their exact imagegen prompts recorded in `docs/ASSETS.md`.
