# RedSheel parallax version

The approved redesign was committed as `cef249e` on `feat/premium-redesign`. The branch `feat/parallax-experience` was created directly from that commit. Both branches are local.

## The second version adds motion across the page.

- The hero headline, sculpture, orbit rings, and conversation cards move on separate paths.
- Section headings move independently of their labels across the homepage and supporting pages.
- The approach section has a larger rotating orbit and a moving background wordmark.
- Result figures and their decorative rings move at different speeds.
- The service emblem rotates and moves vertically as its section passes through the viewport.
- Two large typographic ribbons move in opposite directions with the scroll.
- The photographic section pins, expands its opening frame, zooms and rotates the image, and moves three headline lines independently.
- Process rows move vertically and alternate their horizontal direction.
- The middle pricing plan moves against the outer plans.
- The closing headline, invitation, and footer wordmark each have their own depth.

The website retains the approved brand, copy, services, prices, campaign figures, and conversion paths. The typographic ribbon repeats existing positioning as decorative text.

## Motion follows the visitor’s settings.

Every general parallax layer measures a stationary outer wrapper and transforms an inner wrapper. Desktop travel runs at full strength above 900px width and 649px height. Smaller screens use one fifth of the travel and both cinematic sections stop pinning. Reduced-motion mode removes transforms and pinning. Changes to that preference take effect without reloading the page.

The implementation keeps native scrolling and adds no animation dependency. No video or frame sequence is downloaded.

## Verification covers motion and behavior.

The production build passes. The browser checks cover all four routes at 320px, 390px, 768px, and 1440px. The interaction checks cover campaign controls, service and FAQ accordions, mobile navigation, theme persistence, pricing links, calendar loading, and the email handoff. No booking was submitted.

The motion checks compare transforms before and after scrolling for eight representative layers. They verify the photo stage stays 87px below the viewport top while pinned, reduced motion stops transforms immediately, and mobile and short desktop viewports use normal document flow.

The first visual review caught a headline reaching outside the photo’s opening crop. The inner width was adjusted so the text stays inside the frame.

The original redesign’s verification remains in `QA.md` and `QA-RESULTS.json`. The second version’s results are in `PARALLAX-QA.json`. Its screenshots are in `parallax-film.png` and `parallax-ribbon.png`.

The final checks passed for sixteen route and viewport combinations, eight interaction flows, eight representative scroll effects, and eight accessibility scans across both themes. The photo headline stayed inside its opening frame at 1000px, 1280px, and 1440px. The browser recorded no JavaScript errors. Automated accessibility checks do not replace a full manual audit.
