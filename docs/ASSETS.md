# Asset sources

The current branch uses seven original bitmap illustrations made with the built-in OpenAI imagegen tool. The project serves compressed JPEG or WebP copies. The source PNGs are not needed at runtime.

| Site asset | Use | Saved size |
| --- | --- | --- |
| `public/images/conversation-terrain.jpg` | The pinned conversation landscape in `SignalTerrain.jsx`. | 411 KiB |
| `public/images/paper-corridor.jpg` | The pinned brand scene in `BrandMoment.jsx`. | 391 KiB |
| `public/images/hero-paper-sculpture.webp` | The isolated hero sculpture in `Hero.jsx`. | 261 KiB |
| `public/images/services-paper-fins.webp` | The isolated services sculpture in `Services.jsx`. | 205 KiB |
| `public/images/result-coral.webp` | The first results-panel material study in `Results.jsx`. | 171 KiB |
| `public/images/result-ivory.webp` | The second results-panel material study in `Results.jsx`. | 80 KiB |
| `public/images/result-cocoa.webp` | The third results-panel material study in `Results.jsx`. | 80 KiB |

The exact imagegen prompt for `conversation-terrain.jpg` was:

> Use case: stylized-concept. Asset type: a wide cinematic background for an ultra-premium RedSheel marketing website section; this is an original editorial material study, not a UI screenshot. Primary request: a panoramic landscape made from overlapping sculpted waves of clay and layered paper, suggesting conversations spreading outward. Scene: abstract terrain on a seamless warm ivory backdrop, seen from a low grazing camera angle. Composition: extra-wide 16:9 panoramic framing, undulating forms across the lower two thirds, upper third mostly quiet negative space; foreground ridges larger and sharper, background ridges finer, readable layer separation for parallax cropping. Materials: richly detailed matte terracotta clay, fibrous paper edges, subtle embossed contour lines, tiny mineral grains; tactile but controlled. Lighting: raking studio light from the upper left, soft long shadows, restrained high-end product-photography finish. Palette: deep roasted brown #241913, warm cream #f5efe4, and controlled coral-red #f34451 highlights; no green or blue. Avoid people, phones, computers, logos, speech bubble symbols, letters, words, badges, watermarks, obvious gradients, lens flare, and plastic gloss. Make it feel art-directed and physical rather than generic stock 3D. Output only the image, no text.

The exact imagegen prompt for `paper-corridor.jpg` was:

> Use case: stylized-concept. Asset type: a wide cinematic photographic background for a premium RedSheel marketing website section; original abstract editorial sculpture, not a UI screenshot. Primary request: monumental folded sheets of thick warm ivory paper and roasted-brown clay form an architectural corridor that spirals inward toward a small luminous coral-red aperture. Composition: 16:9 wide landscape, strong central vanishing point slightly right of center, deep brown left half and midtones on the right, generous dark negative space for a large white headline across the left and center, textured folds visible around the edges. Material detail: matte fibrous paper, soft hand-cut edges, subtle clay dust and light grazing the folds; physical gallery installation photographed with a large-format camera. Lighting: dramatic but soft directional studio light, rich shadows, controlled highlights. Palette strictly deep roasted brown #241913, warm ivory #f5efe4, and a restrained coral-red #f34451 accent; no green or blue. Avoid people, phones, computers, logos, icons, letters, words, text, watermarks, stock staircase, glossy plastic, chrome, obvious lens effects, or generic gradients. Sophisticated, quiet, art-directed and believable. Output only the image, no text.

The original SVG paths in `Hero.jsx`, `ThreadStudy.jsx`, `ProcessMap.jsx`, and `ClosingCTA.jsx`, plus the scroll-drawn route in `SignalTerrain.jsx`, need no asset license. The existing RedSheel logo is unchanged. Platform and interface icons come from `react-icons` and `lucide-react`. Bricolage Grotesque, Instrument Sans, and JetBrains Mono load through the Next.js font pipeline and are served by the app after the build.

The `v4` tag preserves the earlier Unsplash staircase photograph. It was **Beige spiral stairs** by Adam Bignell from [Unsplash](https://unsplash.com/photos/beige-spiral-stairs-5Ammg75nSeQ), under the [Unsplash License](https://unsplash.com/license). The current branch removes its local file.

## The v3 tag preserves the stock-media edition.

The sources and their license pages were checked on September 27, 2026. In v3, all assets were served locally. The paths in this table refer to that tag. The people and places illustrate community and creative work; they are not presented as RedSheel employees, clients, or endorsers.

| Local asset                      | Source and author                                                                                                                         | License                                                                                                                               | Treatment                                                                                                  |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `public/images/community.jpg`    | [People in cafe](https://unsplash.com/photos/people-in-cafe-SP4WO9yDqQY) by Spencer Davis                                                 | The source identifies the [Unsplash License](https://unsplash.com/license).                                                           | The image is resized to 1200 × 800. CSS crops it and reduces saturation.                                   |
| `public/images/field-notes.jpg`  | [Pencil on a Notebook](https://www.pexels.com/photo/pencil-on-a-notebook-8099503/) by DS stories                                          | The source identifies the [Pexels License](https://www.pexels.com/license/).                                                          | The image is resized to 900 × 600 and cropped inside the services composition.                             |
| `public/videos/conversation.mp4` | [Hands of a person typing on a cell phone](https://mixkit.co/free-stock-video/hands-of-a-person-typing-on-a-cell-phone-4915/) from Mixkit | The item page identifies the [Mixkit Stock Video Free License](https://mixkit.co/license/#videoFree) for commercial and personal use. | The edit uses seconds 2–11, reduces saturation, removes audio, and encodes H.264 at 1280 × 720 and 24 fps. |
| `public/videos/strategy.mp4`     | [Business people at work meeting](https://mixkit.co/free-stock-video/business-people-at-work-meeting-4809/) from Mixkit                   | The item page identifies the [Mixkit Stock Video Free License](https://mixkit.co/license/#videoFree) for commercial and personal use. | The edit uses seconds 5–15, reduces saturation, removes audio, and encodes H.264 at 1280 × 720 and 24 fps. |

`conversation-poster.jpg` and `strategy-poster.jpg` are first-frame stills extracted from their respective edited films. They retain the same source licenses. The two MP4 files total approximately 1.2 MiB. They have no audio streams and use fast-start metadata. The page adds headlines, overlays, controls, and scroll motion around the licensed footage.

The source downloads came from these URLs:

- The café photograph came from [the Unsplash image CDN](https://images.unsplash.com/photo-1564758866811-4780aa0a1f49?auto=format&fit=crop&w=1200&q=82).
- The notebook photograph came from [the Pexels image CDN](https://images.pexels.com/photos/8099503/pexels-photo-8099503.jpeg?auto=compress&cs=tinysrgb&w=900).
- The phone footage came from [the Mixkit video CDN](https://assets.mixkit.co/videos/4915/4915-720.mp4).
- The meeting footage came from [the Mixkit video CDN](https://assets.mixkit.co/videos/4809/4809-720.mp4).

The conversation orbit, glossy message bubble, and circular arrow graphic are original SVG/CSS artwork in `CommunityPortrait.jsx`, `StudioFilm.jsx`, and `globals.css`. No image-generation tool was used.

## The current thread illustration is original artwork.

`src/components/ThreadStudy.jsx` and the thread styles in `globals.css` draw the paper layers, letterpress backdrop, connector, and example website using HTML, CSS, and SVG. The example question and reply are invented to explain the workflow. The page labels them as illustrative and does not present them as a client conversation, endorsement, or campaign result.

## The V6 generated artwork uses five final prompts.

The exact imagegen prompt for `hero-paper-sculpture.webp` was:

> Use case: stylized-concept. Asset type: isolated hero sculpture for a premium RedSheel agency website, to float above a cream page background. Create one striking physical object: three broad folded ribbons of matte terracotta-red paper and soft clay interlock into an open, asymmetric spiral, with a clear hollow center and a few torn fibrous edges. It should feel like separate voices converging into a useful conversation, without resembling a chat bubble, logo, knot icon, flower, infinity symbol, or generic AI orb. Three-quarter perspective, sculptural silhouette readable at small size, rich depth and soft contact shadows within the folds. Studio product photography with gentle raking light. Palette only coral #f34451, deep red-brown #8f2630, warm ivory highlights. Center the object with generous transparent padding on every side. Transparent background and true alpha channel; no ground plane, room, typography, symbols, watermarks, glossy plastic, chrome, or gradients. Output only the isolated image.

The exact imagegen prompt for `services-paper-fins.webp` was:

> Use case: stylized-concept. Asset type: isolated editorial sculpture for the services section of a premium RedSheel agency website. Create one physical object: four uneven, tall folded-paper fins standing like a small fan or conversation field, each fin curling at its top and casting a shadow onto the one behind it. Arrange them in depth from left to right so their silhouettes feel connected but each remains distinct. The first fin is deep roasted brown, two middle fins are warm ivory and tan, and the final narrow fin has a coral-red inner edge. Three-quarter perspective from a low camera angle, strong sculptural volume, fine paper fibers, restrained matte clay dust. Gallery-quality product photography with raking side light and dramatic shadow, but no stage or ground plane. Composition vertical 4:5 with the artwork centered and useful transparent padding. True transparent alpha background. Avoid people, logos, speech bubbles, symbols, letters, words, watermarks, glossy plastic, chrome, generic orbit rings, and gradient backdrops. Output only the image.

The exact imagegen prompt for `result-coral.webp` was:

> Use case: stylized-concept. Asset type: wide background artwork for a RedSheel campaign-results panel with a large black metric placed by the website over the LEFT HALF. Create a physical close-up landscape of thick matte coral-red paper and clay sheets rising in stepped folds on the RIGHT HALF, with fine engraved contour lines that converge toward one bright ivory cut edge. The LEFT HALF must be calm, nearly uniform coral #f34451 with enough empty space and contrast for overlaid black text. Warm studio side light, tactile fibers and mineral grain, sculptural editorial product photography rather than a chart or stock 3D. Wide 16:9 horizontal composition, no actual numbers, charts, axes, people, logos, letters, text, icons, watermarks, gradients, shiny plastic, chrome, green, or blue. Output only the image.

The exact imagegen prompt for `result-ivory.webp` was:

> Use case: stylized-concept. Asset type: wide background artwork for the second RedSheel campaign-results panel with a large dark metric placed by the website over the LEFT HALF. Create a close-up physical scene of warm ivory and sand-colored paper ribbons fanning outward toward the RIGHT, their fine cut edges and cast shadows making a precise radiating pattern. One restrained coral-red seam runs through the folds. Keep the LEFT HALF calm and mostly uniform warm beige #e1cfb4, with no strong marks beneath future text. High-end editorial still life, tactile matte fiber, side lighting, quiet depth, wide 16:9 horizontal composition. Avoid people, numbers, charts, axes, logos, letters, text, icons, watermarks, gradients, shiny plastic, chrome, green, or blue. Output only the image.

The exact imagegen prompt for `result-cocoa.webp` was:

> Use case: stylized-concept. Asset type: wide background artwork for the third RedSheel campaign-results panel with a large ivory metric placed by the website over the LEFT HALF. Create a close-up physical scene of sculpted roasted-brown clay and thick paper layers forming a deep open channel across the RIGHT HALF. A thin coral-red paper edge follows the channel into the depth. Keep the LEFT HALF calm and almost uniform dark cocoa #241913 for legible light text. Tactile matte fibers, carved clay texture, grazing studio light, high-end editorial still life, quiet but dramatic volume. Wide 16:9 horizontal composition. Avoid people, numbers, charts, axes, logos, letters, text, icons, watermarks, gradients, shiny plastic, chrome, green, or blue. Output only the image.

## The 2026 logo is traced from the client's file.

The client supplied `redsheel-logo-2026.png`, a 400 by 400 image of six off-white blades on an orange-red square. The six blades were traced from its pixels into one SVG path in `src/lib/brandMark.js`, and the trace matches the source shapes closely. The site recolours the mark to its own coral (`#f34451`) and cream (`#fff7ec`), rounds the tile's corners, and draws the blades 15% larger in the tile so they stay readable at nav size. The wordmark beside it is live Bricolage Grotesque text. `public/redsheel-mark.svg` and `public/redsheel-mark-512.png` hold the mark on its own, and the PNG is the logo in the Organization schema. The browser-tab icons in `src/app` and `AnimatedFavicon.jsx` are a separate design and were not changed.
