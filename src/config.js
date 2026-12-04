// Site configuration

// The public address of the site. It defaults to the staging domain so shared
// links preview correctly today. At launch, set NEXT_PUBLIC_SITE_URL to
// https://redsheel.com in Vercel and redeploy.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://redsheel.whynesspower.com"
).replace(/\/$/, "");

export const SITE_NAME = "Redsheel";
export const SITE_TAGLINE = "Organic Reddit marketing";
export const COPYRIGHT_YEAR = "2026";

export const EMAIL = "shreyansh@redsheel.com";
export const FOUNDER = "Shreyansh Malviya";

export const CAL_BOOKING_LINK =
  process.env.NEXT_PUBLIC_CAL_LINK || "redsheel/30min";

// The founder's own X profile, from the original site data.
export const FOUNDER_X = "https://x.com/shreyanshmalviy";

// Social links. The footer, the Organization schema and llms.txt all read this
// list. Use LinkedIn exactly as written, with no ?viewAsMember=true. The founder's
// Reddit profile is deliberately left out: the client's list of 23 November says
// it isn't linked publicly anywhere on the site, so don't add it here.
export const SOCIALS = {
  x: FOUNDER_X,
  linkedin: "https://www.linkedin.com/company/redsheel/",
};

// True only on the real domain. Everywhere else the pages ask search engines
// not to index them, so the staging copy never competes with the live site.
export const IS_LIVE = new URL(SITE_URL).host.replace(/^www\./, "") === "redsheel.com";

// Plausible tracks by hostname, so it follows SITE_URL.
export const ANALYTICS_DOMAIN = new URL(SITE_URL).host;

// Real files go in public/. A slot with no file hides itself.
export const SCREENSHOTS = {
  thread: null, // a real thread for the problem block (04), brand names blurred
};
export const FOUNDER_PHOTO = null; // for example "/founder/shreyansh.jpg"
// Screenshots of real client reactions (Slack, WhatsApp, email). Ask permission
// before using names. Each entry is { src: "/testimonials/one.png", alt: "..." }.
export const TESTIMONIALS = [];

// Search Console and Bing verification. Add the codes from each tool.
export const VERIFICATION = {
  google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "",
  bing: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION || "",
};
