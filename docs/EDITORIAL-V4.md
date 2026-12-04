# The new version explains the work through a thread.

The approved media edition remains at commit `ac762e3` and the annotated `v3` tag. The `feat/scroll-graphic-editorial` branch starts from that commit. All commits and tags remain local.

## The illustration replaces the stock scenes.

`ThreadStudy` replaces the phone film, café photograph, conversation ornament, and separate trust section. The new scene uses original HTML, SVG, and CSS artwork: a buyer’s question, a practical reply, and a coral website panel. A drawn connector joins the stages. The paper layers and letterpress backdrop move at different speeds and angles in response to scroll. A spring smooths position changes. React state updates only when the active chapter changes.

The three explanations stay visible throughout. The illustration identifies its question and reply as an example. It does not add a customer identity, vote count, testimonial, or result. The stock planning film and notebook image are also removed, along with their unused components and media files. The architectural photograph and original hero artwork remain.

The scene pins only when the viewport is wider than 1100px and at least 1000px high. Shorter and narrower screens use normal document flow and viewport-based scroll offsets. Reduced motion removes transforms and pinning. The complete example renders without JavaScript. The page makes no video requests.

## The copy names the work and the results.

The audit records 86 targeted passages across the four routes, shared components, and metadata. It lists the old wording, the problem, and the replacement in `COPY-AUDIT-V4.md`. The new hero says, “Your buyers ask Reddit. We reply.” Service descriptions name research, writing, posting, replies, and ads. Result headlines lead with the supplied campaign facts. Pricing and contact copy explain scope and the next action.

The initial phrase replacements were slightly longer because they replaced vague metaphors with specific work. Removing the repeated trust section, stock-media captions, and planning-film slogan also removes repeated marketing copy. Accurate interface labels and factual passages remain.

A direct comparison with v3 verified that result figures, labels, channels, categories, tags, and detail fields are unchanged. It also verified every plan price and feature, the service names and scope lists, and all team records.

## The checks cover the content, layout, motion, and booking paths.

The production build passes. Browser checks cover all four routes at 320px, 390px, 768px, and 1440px widths. The carousel, both accordions, saved theme, mobile navigation, pricing handoff, on-demand calendar, and audit handoff pass. No real booking was submitted.

Automated accessibility scans report no violations across the four routes in light and dark themes. Separate scene checks cover both themes, layer movement, path drawing, chapter progression, viewport fit, short-screen layouts, a live reduced-motion change, and rendering without JavaScript. The architectural headline still fits its opening frame at three desktop widths.

`EDITORIAL-QA.json` records the checks. The screenshots show the opening scene, the completed connector, and the phone layout. Checks ran in Chromium; physical mobile devices were not tested.
