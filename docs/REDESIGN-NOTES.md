# RedSheel website redesign

## The content audit established the scope.

The original site had four routes. The homepage introduced a conversation workflow, platform coverage, four business metrics, links to services and results, and four FAQs. The services page contained four services, Reddit and X capabilities, and a four-step process. The results page contained six campaign outcomes. The contact page contained a Cal.com booking embed, an audit form, and three team contacts. A pricing component held three plans but appeared on no route.

The redesign keeps these services, scopes, figures, prices, FAQs, and contacts. The homepage now tells the full story and exposes pricing. The supporting pages contain the detail. Shared content lives in `src/lib/content.js`.

The original email form only called `preventDefault()` and had no destination. The new form sends the visitor to the configured Cal.com event with their email prefilled. The form explains that handoff. It makes no claim that a lead was stored or an email was sent. The old promise of an emailed response within 24 hours was removed because the repository contained no delivery service.

The original metadata called RedSheel the only agency built exclusively for Reddit and X. That exclusivity claim had no supporting evidence in the project. The metadata now states the actual offer.

## The research informed the structure.

These are observed presentation patterns, not evidence of conversion lift for RedSheel.

| Reference                                           | The observation informed this change.                                                                                                                                    |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [Soar](https://www.soar.sh/)                        | Its homepage connects a buyer problem to community discovery, delivery, and measurement. RedSheel now explains the path from a conversation to a useful business action. |
| [Foundation](https://foundationinc.co/)             | Its homepage explains research, creation, distribution, and measurement in detail. RedSheel now makes its daily work and reporting visible beside the outcome claims.    |
| [Grow and Convert](https://www.growandconvert.com/) | Its site presents a focused service offer and named capabilities. RedSheel’s services now have concrete descriptions and visible deliverables.                           |
| [Locomotive](https://locomotive.ca/en)              | Its site gives featured projects a prominent role. RedSheel now gives each selected campaign a large composition, a clear result, and a readable explanation.            |
| [Uncommon](https://www.uncommon.studio/)            | Its restrained navigation makes work the focus. RedSheel now uses fewer competing navigation choices and a consistent invitation to talk.                                |

Research covered public page content and structure. The reference sites were not subjected to a full browser, typography, or performance audit. The final visual direction is original to this redesign.

The conversion hypothesis is that a clear offer, earlier evidence, transparent scope and pricing, answers to account-control concerns, and a working booking path will help more qualified visitors act. Conversion lift needs real traffic measurement; the redesign does not prove it.

## The copy audit preceded the rewrite.

The review found these repeated patterns in the original copy. This table records the finding before the new treatment so the meaning can be checked.

| Original copy or pattern                                      | The finding led to this treatment.                                                                                                                                                                      |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| “The better way to turn community conversations into demand.” | “Better” did not explain the difference. The hero now states “Be the brand they talk about” and explains that RedSheel finds relevant conversations.                                                    |
| “Move through the system by decision.”                        | This described the website rather than the client’s problem. The homepage now shows the offer, evidence, services, process, and plans directly.                                                         |
| “Sharper conversation design.”                                | The phrase hid the actual work. New descriptions name community research, posts, useful replies, and follow-up actions.                                                                                 |
| “Focused systems. Real traction.”                             | These fragments could describe any agency. The service section now links the client’s next chapter to a conversation and lists the specific work.                                                       |
| “Thread, reply, and credibility engine.”                      | The phrase obscured the mechanism. Service copy now explains founder voice, threads, and regular replies. The original campaign description remains in the results data to preserve the supplied claim. |
| “Two channels, one operating standard.”                       | The line did not explain platform expertise. The platform section now describes what RedSheel does on Reddit and X.                                                                                     |
| “A compact operating system for conversation-led growth.”     | The software metaphor did not help the buyer. The process now explains the audit, strategy, daily work, and reporting.                                                                                  |
| “Pull forward what compounds.”                                | The phrase hid the reporting decision. The new process says that the team reviews responses, tracks demand, and refines the next round.                                                                 |
| “Straightforward plans, designed to read like a product.”     | The sentence described the page presentation. The pricing section now helps visitors choose a starting scope.                                                                                           |
| “A booking flow that feels native to the site.”               | The sentence described interface implementation. The contact page now explains what the strategy call covers.                                                                                           |
| “Simple context on the left, clean scheduling on the right.”  | Layout commentary displaced useful content. The booking section now explains platform fit, growth challenges, and recommendations.                                                                      |
| “Drop your email” and “within 24 hours.”                      | The promised workflow did not exist. The form now names and implements a calendar handoff.                                                                                                              |
| “No fake hype” and “No generic marketing menu.”               | These claims did not explain the service. The rewrite states what RedSheel researches, writes, publishes, and reports.                                                                                  |

Metrics and plan features retain their original numbers and scopes. Interface labels remain short labels. Paragraphs and new marketing sentences describe the work in plain language.

## The visuals keep the original brand.

The design retains the original logo, coral, cream, brown, Fraunces, and monospace utility labels. DM Sans replaces monospace for paragraphs. The new layouts use generous space, large editorial headlines, a custom conversation sculpture, a featured results composition, a licensed architectural image, a visible process, and clear pricing.

Motion includes layered hero parallax, a pinned approach section, scroll progress, moving rings, staggered story steps, an image zoom with an independent headline, a sticky process introduction, section entry reveals, and a gently moving closing invitation. Mobile and reduced-motion layouts remove pinning. The browser retains native scrolling.

## A pre-existing configuration issue blocked the first build.

The checked-in `postcss.config.mjs` contained approximately 30 KB of appended obfuscated JavaScript. The added code included network and process references and duplicated `createRequire` and `require` declarations. Turbopack rejected it. The file now contains only the Tailwind PostCSS plugin configuration. The build passes with that replacement. This work did not audit the wider machine or establish what that old code may have done before this session.

## The remaining content limit is evidence provenance.

All campaign figures and business metrics came from the existing source. The repository did not include named client approvals or source reports for those figures. No testimonials, client logos, guarantees, or new outcome statistics were invented. The site preserves the supplied figures; the business owner should confirm their evidence before publishing.
