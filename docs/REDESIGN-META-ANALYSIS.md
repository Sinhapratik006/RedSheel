# RedSheel redesign meta-analysis and reusable website playbook

## Why this document exists

This document records the decisions, experiments, failures, and implementation patterns that shaped the approved RedSheel website through `v6`. It is written so a future designer or agent can reuse the method on another site without copying RedSheel’s brand or assuming that visual polish alone raises conversion.

The record draws on the conversation, the version tags, the commit history, the design notes, the asset record, and the saved QA reports in this repository. It describes observable decisions and their outcomes. It does not claim to expose private hidden reasoning.

The work used sequential versions and visual review. It did not run a controlled A/B test with randomized visitors, analytics goals, or measured conversion lift. When this document describes a “worked” decision, it means the user approved that direction or the implementation passed the listed rendering and behavior checks. It does not mean a conversion experiment proved it.

## The outcome that mattered

The goal was to make a familiar agency landing page feel like a distinct, art-directed brand experience. RedSheel needed to keep its warm cream, roasted brown, and coral palette, explain Reddit and X marketing clearly, retain the supplied business content, and make a visitor’s next step easy to find. The user wanted an expressive, deeply visual page with parallax and a level of craft inspired by [Midcentury](https://www.midcentury.xyz/).

The approved result keeps the source brand and facts while using a more coherent visual world: layered paper and clay, purposeful routes and diagrams, larger expressive typography, and scroll motion attached to the story. The central improvement was not the raw number of effects. It was giving each important section a visual idea that helps explain what RedSheel does.

The final source is tagged `v6` at commit `36f0da1`. The GitHub repository has `main` and `staging` at that commit. GitHub releases `v2` through `v6` preserve the approved milestones, and `v6` is marked as the latest release.

## Starting point and content constraints

The original repository had four routes: home, services, results, and contact. It held platform coverage, service scopes, campaign figures, plans, FAQs, team contacts, and a booking flow. The pricing component existed but was not surfaced as part of the original page story. Some old marketing lines were abstract or repetitive. One email form promised a response workflow that the code did not implement.

The redesign began by listing content that could change and content that could not change without evidence. Supplied service scope, channel names, prices, result figures, FAQs, and contact records were preserved. New testimonials, client names, performance claims, and guarantees were not invented. The old email promise was changed to describe an actual calendar handoff. This distinction made it possible to sharpen the sales story without silently creating new business claims.

The original content inventory and research notes are in `REDESIGN-NOTES.md`. The before-and-after copy review is in `COPY-AUDIT-V4.md`. Business data is held in `src/lib/content.js`, which makes it easier to compare the site’s claims with their source.

## The design moves that proved useful

The user’s reference, Midcentury, served as a directional sample. The useful observations were its confidence in scale, restrained navigation, coherent graphic language, and sections that feel like separate scenes within one designed world. RedSheel kept its own logo, palette, message, and material vocabulary. It did not reproduce the reference’s identity.

The earlier competitive review also looked at public structure from [Soar](https://www.soar.sh/), [Foundation](https://foundationinc.co/), [Grow and Convert](https://www.growandconvert.com/), [Locomotive](https://locomotive.ca/en), and [Uncommon](https://www.uncommon.studio/). These references helped frame a clear service journey, visible work, specific capabilities, featured proof, and a restrained navigation system. The research recorded presentation patterns; it did not provide evidence that those patterns increase RedSheel’s conversion rate.

The most useful general lesson is to borrow principles, not surface styling. For a new project, write down the reference’s observable pattern and the user need it may solve. Then adapt that pattern to the client’s palette, words, proof, and product. Do not copy a reference’s signature art or imply its conversion results apply to a different audience.

## How user feedback changed the direction

The feedback arrived in stages and pointed to different levels of the design. Treating every comment as “add more animation” would have missed the real issues.

| Feedback signal | What it revealed | What changed next |
| --- | --- | --- |
| The user liked the first parallax direction and asked to preserve a version before expanding it. | The visual direction was working, and approved states needed to remain recoverable. | The work was preserved with version commits and tags before the next pass. |
| The user asked for more images, videos, and graphics. | Some sections felt visually sparse, and the page needed more authored visual material. | V3 increased media density, then V4 and V6 assigned original artwork to sections with a clear story role. |
| The supplied screenshot showed a missing image and an unavailable film. | A large asset failure can erase the visual anchor and make the page feel unfinished. | The response moved critical artwork into local assets and replaced a film-led scene with a code-native illustration. |
| The user called out “AI slop,” weak copy, and graphics that felt mid. | Asset volume and smooth animation do not substitute for a distinct visual system or specific writing. | Copy was audited across routes; stock repetition was removed; visual sections received related but varied art; business claims stayed grounded in supplied data. |
| The user shared Midcentury as a reference, while asking to keep RedSheel’s colors and theme. | The desired quality was in scale, finish, and art direction, while brand identity still mattered. | Typography and compositions became more expressive, but the RedSheel palette, logo, and message remained. |
| The user liked the direction but still disliked the type family and size. | Approval of the overall idea did not mean each system detail was final. | V6 changed the font system and reviewed the hierarchy across the page and viewport sizes. |

The reusable feedback method is to classify each comment before editing. It may point to content clarity, visual coverage, art direction, typography, motion quality, a broken state, or a preference. Translate it into the smallest design hypothesis that explains the observation, then check the result in context. A request for “more graphics” can mean missing section coverage; it does not always mean more decorative objects.

## Version-by-version record

| Version | What changed | What the iteration taught us |
| --- | --- | --- |
| The first premium redesign, committed as `cef249e` | The page gained a clearer offer, simpler copy, featured results, service detail, visible pricing, and a more direct booking path. It introduced an editorial composition and original graphic elements while keeping the brand palette. | A premium page needs a clear sales narrative before it needs motion. Buyers should see the offer, proof, scope, price, and next action in a deliberate order. |
| `v2`, commit `6fa902b` | Parallax spread across the hero, section headings, results, process, pricing, and footer. A photo sequence pinned, opened, and zoomed as the visitor scrolled. | Motion can make an existing narrative feel spatial, but a repeated transform on every block becomes decoration. Larger effects need to support a section’s meaning and must survive text-fit checks. |
| `v3`, commit `ac762e3` | Licensed cafe and notebook photos, two short silent stock films, poster stills, and original orbit graphics added more media. Films loaded only when appropriate and fell back to stills. | More assets can enrich a page when their source and role are clear, but stock scenes may feel generic beside original art. Media adds loading and failure states that need design, licensing, and reduced-motion treatment. |
| `v4`, commit `a5271b4` | Stock media and a repeated trust section were replaced by `ThreadStudy`, a code-drawn question, reply, and example website linked by an animated route. The copy audit replaced vague agency language with named work and outcomes. | The strongest visual was an explanation, not an illustration placed beside the explanation. A single original scene could replace several disconnected assets and make the service easier to understand. |
| `v5`, commit `9e3cd20` | A paper-and-clay landscape, a folded-paper corridor, and a more geometric type direction extended the material world. Outfit and Manrope replaced the earlier typography. | Typography is part of the page’s art direction, and a font that looks fashionable in isolation may still miss the owner’s taste. A visual direction needs a real review with the whole page, not just a font name. |
| `v6`, commit `36f0da1` | Bricolage Grotesque and Instrument Sans replaced Outfit and Manrope. New local paper sculptures and result-panel studies filled visual gaps. The hero, services, results, process, closing area, and supporting route intros gained distinct artwork or motion. Scroll progress gained spring smoothing. | The page felt more complete when every major section had a considered visual role. Section variety, local assets, larger type, and restrained spring motion did more than simply adding another video or another parallax layer. |

The versions remained independently recoverable as tags. This mattered because the user approved earlier designs along the way. Each iteration could take a bigger visual risk without losing the approved reference point.

## The experiments, including what did not hold up

### Parallax everywhere was a useful prototype, not the final rule

The v2 pass intentionally tested broad parallax: text, imagery, labels, ribbons, price cards, process rows, and decorative marks moved at different rates. This quickly showed the potential of depth. It also created a risk of motion fatigue and visual noise.

The reusable lesson is to begin with a broad motion map, then remove effects that do not clarify an idea, establish hierarchy, connect two parts of a story, or create a deliberate transition. Motion is most valuable when different layers have distinct roles. A foreground sculpture can drift slightly, a route can draw forward, and a heading can rise at a different rate. If every element moves in the same way, the page feels like an effect preset.

### Stock photos and films improved density but weakened authorship

V3 used licensed images and videos to fill the page with people and real-world environments. The media had clear captions and technical fallbacks. Yet the site still risked looking like a generic agency site because the photos did not share the same material logic as the custom graphics.

One screenshot supplied during the work showed a broken image location and a dark film frame reporting that the video was unavailable. This made the problem concrete: a large empty media box can dominate the viewport and make an expensive-looking design feel broken. A remote source or an unavailable video should never be the only way a section communicates its point.

The fix was not to add another remote embed. The next version replaced the media-heavy passage with local, code-native artwork. The lesson for future work is to test actual network and failure states, use a local poster or stable local file for critical imagery, and treat fallback states as part of the design. Use stock footage only when it contributes something original photography, a diagram, or CSS/SVG cannot provide.

### A visual object must belong to a visual system

The first hero artwork and later decorative shapes helped establish a visual style, but isolated attractive assets did not solve blank stretches elsewhere. The user called out sections with no graphics and later described existing graphics as “mid.” This feedback pointed to coverage and art direction, not only asset count.

The later pass assigned visual jobs to sections. Results received material backgrounds designed around the text position. Services received a sculptural form related to the paper world. The process received an SVG route with four meaningful stages. The closing section received a contour field. Route intros received local artworks. This made the page feel composed from one family while preserving different silhouettes and rhythms.

For another project, map every section before generating artwork. Give each major section a visual anchor, label the job it performs, then check for repeated patterns. A section does not need an image if a typographic composition or diagram does the work better. The goal is visual completeness and variation, not an image in every container.

### The font choice needed an explicit second pass

V5 used Outfit for headings and Manrope for body copy. The user later said the family and size still did not feel impressive. V6 switched to Bricolage Grotesque for headings and Instrument Sans for body copy while keeping JetBrains Mono for small labels.

The lesson is not that one named family is universally better. The lesson is to treat typography as a system and review it in context: headline scale, line breaks, measure, weight, body contrast, labels, and phone behavior. The chosen face has to support the brand’s character without making long paragraphs tiring. Inspect the page at the intended viewport sizes before locking the font. Keep a fallback stack and avoid depending on a remote font request for basic readability.

### Copy became stronger when it named the work

The copy review identified metaphors, repeated “conversation” claims, generic agency phrasing, and text that narrated the interface rather than the service. Lines such as “Sharper conversation design” and “Focused systems. Real traction.” sounded polished but did not tell a buyer what the team does. The later copy named research, writing, posting, replies, advertising, and reporting.

The hero line, “Your buyers ask Reddit. We reply,” works as a concrete entry point because it names a behavior and a role. Supporting copy explains the service instead of repeating the headline in a new metaphor. Result headings lead with supplied campaign facts. Pricing and contact sections explain what a visitor can choose or do next.

The reusable rule is to keep one memorable headline, then use plain supporting copy to answer: What do you do? For whom? What proof is available? What will happen after I click? Keep numeric claims tied to source data and label illustrative examples as examples.

## The most reusable implementation patterns

### Measure a stable anchor and transform an inner layer

The shared `Parallax` component observes an outer wrapper and transforms an inner `.depth-layer`. The wrapper stays still, so its measured scroll progress cannot change because of the transform. This avoids a feedback loop in which transformed geometry affects the next measurement.

The component maps progress through vertical travel, optional horizontal travel, rotation, and scale. It uses `useScroll`, `useTransform`, and `useSpring` from Framer Motion. Springing the progress signal makes the artwork settle smoothly behind native browser scrolling. The browser still owns scroll input; the page does not fake or capture scroll.

Use this pattern when multiple art layers need motion. Keep the measured anchor separate from the moving layer. Prefer transform and opacity work over layout-changing properties. Give the section enough overflow room so translated art does not clip unexpectedly. Test the first and last scroll positions, not only the middle.

### Use motion scale as a shared preference, not scattered checks

`useMotionScale` centralizes responsive and reduced-motion behavior. Full travel applies to larger, taller viewports; smaller screens use a lower multiplier; reduced motion uses zero. Components use the same preference so one scene does not keep moving after another becomes still.

Some scenes also pin only above their own viewport thresholds. The thread study and terrain use more restrictive rules because they need enough vertical room to read. Smaller screens return to normal document flow. This is a deliberate design decision: preserve the explanation and reduce the movement when the viewport cannot support the full composition.

The transferable principle is to define a motion policy once, then let complex scenes request appropriate strength. Listen for live preference changes. Reduced-motion mode should remove transforms and pinning while keeping all content visible and in a useful order.

### Give code-native graphics semantic jobs

`ThreadStudy.jsx` draws the conversation example in HTML, CSS, and SVG. `ProcessMap.jsx` uses an SVG path to connect the four process stages. `SignalTerrain.jsx` draws a route over local terrain. These graphics stay crisp, load without video, and can animate a specific path or node.

Raster artwork and vector artwork serve different jobs. Generated raster images supply tactile light, shadows, paper fibers, and material variation. SVG supplies routes, labels, diagrams, and precise animation. Combining them made the scenes richer while keeping key information editable and accessible.

Do not put meaningful text only inside an image. Mark decorative SVG as hidden from assistive technology; give informative images useful alternate text. Build illustrative examples with a visible “example” label when a visitor could mistake them for customer content.

### Design the image for the layout before generating it

The V6 generated assets were created with the built-in OpenAI imagegen tool and saved locally. The prompts named the asset’s use, physical material, composition, light, palette, crop, negative space, and things to avoid. The result-card prompts reserved one side for overlaid metrics. Isolated sculptures requested true transparency and padding. Prompts prohibited fake text, logos, UI screens, and generic shiny plastic.

This instruction pattern is reusable:

1. Name the intended component and what it should communicate.
2. Specify the aspect ratio, viewpoint, and placement of visual weight.
3. Reserve calm negative space where HTML text will sit.
4. Give the asset a small palette and a limited material vocabulary.
5. Name visual clichés to exclude, including fake labels and generated typography.
6. State whether the background must be transparent and ask for safe padding around the subject.
7. Save the final prompt, source, use, dimensions, and compression details with the asset record.

The exact V6 prompts and older media source records are in `ASSETS.md`. Keeping a prompt record lets another person reproduce a family of assets and review how an image was made.

### Put every section into an intentional art direction

The V6 visual family uses paper, clay, contour lines, coral seams, and soft studio light. Each section changes composition, scale, and silhouette to avoid looking copied. This balance is key: consistent materials create cohesion; varied layouts create pacing.

Create a section map with columns for narrative role, key copy, graphic anchor, motion behavior, mobile layout, and reduced-motion behavior. Look for long runs of text without a visual counterpoint and runs of repeated cards that flatten the page. Use one or two memorable compositions rather than turning every section into a bordered tile.

## Conversion decisions and evidence limits

The page structure moved toward a buyer’s questions. The hero identifies the work. Platform coverage explains where the work happens. The thread example shows what a useful interaction can look like. The results section presents existing proof. Services and process make scope legible. Pricing helps visitors self-select. FAQs handle hesitation. Contact makes the next action clear.

This is a conversion hypothesis, not a measured outcome. A future A/B test should isolate one decision at a time. For example, compare the current hero headline with a direct service headline while keeping the page, traffic source, and CTA fixed. Define qualified inquiry or completed booking as the primary outcome, and watch CTA clicks and form starts as diagnostic signals. Do not infer success from scroll depth or time on page alone.

Track performance by route, device class, and traffic source. Check whether media or animation delays the first useful paint. Treat third-party calendar loads and form handoffs separately from local interactions. Do not publish a conversion claim until analytics show it.

The campaign figures were supplied in the original content. The repository did not contain source reports proving them. The redesign preserves the figures and does not prove their accuracy. The business owner should attach source evidence before publishing high-stakes claims.

## The browser failures and checks that changed the implementation

Visual review exposed issues automated build checks would not find. The hero text extended beyond the photo’s opening crop at some widths; the inner frame was adjusted after checking several desktop sizes. A services illustration disappeared on mobile because a previous rule hid its containing section; the mobile styles were changed to bring the artwork back. A contact-page sculpture competed with its caption; the caption was moved above the art. An old external video path and image state showed that a decorative scene could become a dominant empty rectangle.

The documented browser checks cover all four routes at 320px, 390px, 768px, and 1440px. The v6 pass checked image load state, route overflow, scroll response, carousel changes, accordion behavior, theme toggling, and reduced motion. Earlier records cover mobile navigation, pricing links, calendar handoff, keyboard behavior, dark mode, and accessibility scans. The v6 final checks found no horizontal overflow or image failures at those widths, and its automated axe scan found no violations on the checked homepage state.

These results describe Chromium checks. They do not establish behavior on every physical phone, browser, network, or assistive technology. A future project should repeat the high-risk checks on target devices and inspect any third-party embed separately.

## A reusable workflow for a premium landing page

### 1. Inventory the real content and routes

List every route, section, CTA, claim, price, result, form, and data source. Mark each item as verified, supplied but unverified, illustrative, or unsupported. Keep business truth separate from copy style. Record missing workflows before rewriting promises.

### 2. Map the buyer’s decision path

Order sections to answer the buyer’s questions, rather than to show the components that already exist in code. Decide where the page explains the offer, demonstrates it, proves it, scopes it, prices it, handles objections, and asks for action. Remove duplicate sections that repeat the same promise without adding proof.

### 3. Review a small set of references

Choose references for distinct reasons: one for information structure, one for proof, one for art direction, and one for interaction. Record what is visible on the page and what you infer. Do not call design patterns conversion facts unless you have data. Translate each reference into a principle that can work with the brand’s own assets and message.

### 4. Set the design system before polishing individual sections

Choose heading, body, and utility type roles. Set color tokens, content width, gutters, section spacing, corner style, image treatment, and a restrained set of materials or motifs. Preview several font sizes and line breaks at phone and desktop widths before implementing the entire page.

### 5. Give each major section a visual role

Create a section map. Assign original SVG or CSS diagrams to process ideas, local raster art to material scenes, photography to genuine human context, and video to moments that gain from movement. Reserve text space in the composition. Avoid generating assets before you know their crop and job.

### 6. Implement motion in layers

Start with the anchor and one foreground layer. Add depth differences only where they improve hierarchy or story. Use native scroll position, stable measurement wrappers, spring smoothing, responsive motion strength, and live reduced-motion settings. Add pinned scenes only when the viewport has enough space to understand them.

### 7. Make fallback behavior a first-class state

Store critical art locally when practical. Add image dimensions to avoid layout jumps. Provide video posters and controls that reflect actual playback. Handle unavailable media without a black hole. Keep core copy, navigation, prices, and CTA available if animation or JavaScript fails. Check low-power and reduced-motion paths.

### 8. Rewrite copy after the structure is clear

Replace abstract phrases with named work, specific audience, accurate proof, useful details, and direct actions. Preserve facts. Remove duplicated messages and interface commentary. Label examples. Keep enough personality in the headline and art direction so plain copy does not make the whole brand generic.

### 9. Review the whole page at real sizes

Inspect top, middle, and bottom compositions at wide desktop, tablet, common phone, and narrow phone widths. Scroll through each pinned scene. Check text overlap, crops, clipping, empty columns, image loading, and transitions between sections. Review light and dark modes if both exist.

### 10. Preserve decisions and test only what can be claimed

Save one branch or tag for each meaningfully different approved direction. Keep source and license details for external assets, and prompts for generated art. Report usability and visual QA separately from conversion results. Set up analytics and a controlled A/B test before claiming that the design increased leads.

## How this record can become reusable skills

This project contains several independent kinds of work. A single broad “make it premium” skill would hide useful boundaries and could push unrelated sites toward RedSheel’s paper-and-clay style. A reusable skill set should keep the method while allowing each brand to choose its own visual language.

| Candidate skill | Invoke it when | It should produce |
| --- | --- | --- |
| Website content and conversion audit | A user asks to revamp an existing website, improve clarity, or make a site convert better. | A route and section inventory, an evidence map for business claims, a buyer-decision sequence, a conversion hypothesis, and a list of broken or unsupported flows. |
| Reference-site art direction | A user provides example sites or asks for a premium visual direction. | A short observation sheet that separates visible design patterns from assumptions, plus a project-specific art direction and a section composition map. |
| Original visual asset planning | A site needs new imagery, generated artwork, or a more coherent visual family. | An asset brief that states each image’s role, crop, palette, text-safe area, material, licensing or generation source, fallback, and exact prompt. |
| Scroll motion design and implementation | A user asks for parallax, pinned sections, scroll drawing, or cinematic page transitions. | A motion map, reusable layer primitives, responsive and reduced-motion rules, mobile alternatives, and stable measurement behavior. |
| Landing-page copy refinement | Existing website text is vague, repetitive, or too ornate. | A source-preserving copy audit, revised headline hierarchy, specific service language, accurate CTAs, and a list of claims that need proof. |
| Visual website QA and release record | A redesign is ready for review or has passed several iterations. | Route and viewport checks, failure-state findings, concise release notes, preserved version checkpoints, and a clear boundary between usability evidence and conversion results. |

Each skill should state its inputs, its outputs, and its stop conditions. It should ask for missing facts only when those facts block safe or accurate implementation. It should not ask the user to approve routine design choices when the request already authorizes a redesign. It should stop short of publishing unsupported business claims, treating design references as proven conversion data, or claiming A/B results without a real experiment.

The skills should share a few rules: inspect the actual source before proposing a redesign; preserve facts and working conversion routes; localize critical assets or design a visible fallback; use motion to explain the content; respect reduced motion; and record what was checked. Brand colors, motifs, fonts, and section order should remain project-specific inputs.

## A compact checklist for future projects

- The page says what the company does in the first screen.
- Each section advances the buyer’s decision instead of repeating the same claim.
- Important facts have a source or an explicit caveat.
- Every major section has a visual reason to exist.
- Images have intentional crops and quiet space for copy.
- Graphics and photos belong to one art direction without repeating one composition.
- Parallax layers move at different rates for a reason.
- Scroll remains native, and reduced motion keeps the story readable.
- Media failure leaves a complete, designed fallback.
- Type scale and line breaks work at phone and desktop sizes.
- CTAs work, links carry expected context, and forms describe their real handoff.
- Browser review includes narrow screens, intermediate sections, theme states, and reduced motion.
- Releases preserve approved milestones, while `main` represents the current approved version.
- The report distinguishes user preference, visual QA, usability evidence, and measured conversion.

## Repository records to consult

- `REDESIGN-NOTES.md` records the original content inventory, early research, copy rationale, and conversion hypothesis.
- `COPY-AUDIT-V4.md` records targeted copy changes and why repeated stock-media language was removed.
- `PARALLAX-V2.md` records the broad motion experiment, responsive thresholds, and visual review issue.
- `MEDIA-V3.md` records stock-media choices, technical treatment, fallback behavior, and its QA limits.
- `EDITORIAL-V4.md` records the conversation graphic and the content and result invariants.
- `ASSETS.md` records current and prior asset sources, licenses, local paths, and exact image generation prompts.
- `DESIGN.md` records the current design tokens, motion model, page order, and interaction constraints.
- `QA.md`, `QA-RESULTS.json`, `PARALLAX-QA.json`, `MEDIA-QA.json`, and `EDITORIAL-QA.json` record checks from their respective versions.

Together, these documents describe a repeatable method: understand the content, order the story, choose a coherent visual language, make each scene earn its place, layer motion with care, and report only what the evidence supports.
