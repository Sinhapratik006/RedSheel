---
name: redsheel
description: RedSheel website guidance for an editorial community marketing site with cream and brown surfaces, coral accents, large serif headlines, and scroll-driven storytelling.
---

# RedSheel website guidance

Read `DESIGN.md` before changing the site. It describes the current design and replaces the earlier bento-based layout rules.

Keep the original logo and the cream, brown, and coral brand palette. Use Fraunces for display type, DM Sans for reading and controls, and JetBrains Mono for small labels. Use the shared CSS variables, `.container`, `.section`, `.button`, and `SectionTitle` component.

Keep services, results, pricing, FAQs, process steps, and team details in `src/lib/content.js`. Do not invent testimonials, client names, metrics, or chart history. Example conversations must remain labeled as examples.

Use scroll motion to explain the relationship between conversations, trust, and demand. Keep native scrolling and respect reduced-motion preferences. Phones use the unpinned story layout. Keep all essential text available without waiting for an animation.

Keep calls to action connected to the contact route and the configured calendar. The audit form must describe its scheduling handoff honestly. Keep the direct calendar link available when the iframe is unavailable.

Run the production build and inspect all affected routes on mobile and desktop. Check contrast in both themes, keyboard use, focus styles, and horizontal overflow. Record third-party asset sources in `docs/ASSETS.md`.
