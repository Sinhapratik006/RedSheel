import { SITE_URL } from "../config";

// The AI crawlers are named one by one even though "*" already lets them in, so
// the file says so outright. OAI-SearchBot feeds ChatGPT search, and the rest are
// the crawlers behind ChatGPT, Claude, Perplexity and Gemini. Staging serves the
// same file, which is safe because its pages carry noindex.
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "PerplexityBot",
  "Google-Extended",
];

export default function robots() {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      ...AI_CRAWLERS.map((userAgent) => ({ userAgent, allow: "/" })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
