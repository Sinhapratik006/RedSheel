# RedSheel verification

The final production build passed with `npm run build`. `git diff --check` also passed. The existing uncommitted change in `package-lock.json` was preserved.

Chromium checks covered `/`, `/services`, `/results`, and `/contact` at 320px, 390px, 768px, and 1440px. All sixteen route and viewport combinations had no horizontal page overflow. Each route returned HTTP 200 and contained one primary heading.

Axe scans checked WCAG 2 A, AA, and WCAG 2.1 AA rules on every route in both themes. All eight scans returned no violations. Automated checks do not replace a full manual accessibility audit. The third-party calendar was not included in those scans.

The browser checks confirmed these behaviors:

- The campaign carousel advances, goes back, and wraps through all six outcomes.
- The service accordion shows the selected service and closes the previous one.
- FAQ buttons open and close their associated answers.
- The theme control works and the selected theme survives a reload.
- The mobile menu closes with Escape and after same-page anchor navigation.
- Pricing links carry the selected plan to the contact page.
- The calendar iframe loads after a visitor requests it.
- The audit form validates an email and passes the encoded value to the configured calendar.
- Reduced-motion mode removes parallax transforms and the pinned story layout.
- The main headline, prices, and contact link render with JavaScript disabled.

The final interaction pass recorded no browser JavaScript errors. The form handoff test intercepted its final navigation; it did not send a lead or submit a booking. A separate live calendar check received HTTP 200 and displayed Shreyansh Malviya’s 30-minute meeting, Google Meet, and the calendar. It did not confirm any appointment.

The checks used Playwright and axe from a temporary directory. They added no application dependencies. Machine-readable results are in `QA-RESULTS.json`. Final viewport screenshots are in `preview-desktop.png` and `preview-mobile.png`.

The redesign preserves the original metrics and campaign claims. Their source evidence is not present in this repository. The work does not establish conversion lift; that requires measurement after publication.
