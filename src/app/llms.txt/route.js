import { EMAIL, FOUNDER, SITE_URL, SOCIALS } from "../../config";
import { services } from "../../lib/content";

export const dynamic = "force-static";

const SOCIAL_LINES = [
  ["X", SOCIALS.x],
  ["LinkedIn", SOCIALS.linkedin],
]
  .filter(([, href]) => href)
  .map(([label, href]) => `- ${label}: ${href}`)
  .join("\n");

// Plain text for AI crawlers. No marketing language. URLs follow SITE_URL.
export function GET() {
  const body = `# Redsheel

Redsheel is an organic Reddit marketing agency. We write posts and comments in the subreddits where people compare products, so the threads keep bringing in readers and show up in search and in AI answers.

Redsheel is run by ${FOUNDER}, a moderator of several of Reddit's larger subreddits, with more than 75,000 karma. That means the agency knows how subreddit rules are enforced as well as how they are written, and knows many of the moderators who run other communities. It is a small team.

Our campaigns have delivered more than 32 million impressions. Nothing is bought, generated at volume or reused across subreddits. Every post is written by a person who read the subreddit first.

## Who it is for

Software, apps, marketplaces, fintech and creator businesses whose buyers research on Reddit before they buy, including YC-backed startups, across the US, Europe and India. We say so on the first call when Reddit is not the right channel for a category.

## Services

${services.map((service) => `- ${service.title}: ${service.home}`).join("\n")}

We don't publish pricing or case studies. Both are covered on a call.

## Contact

- Email: ${EMAIL}
- Book a call: ${SITE_URL}/contact

## Elsewhere

${SOCIAL_LINES}

## Pages

- Home: ${SITE_URL}/
- What we do: ${SITE_URL}/services
- FAQ: ${SITE_URL}/faq
- How to choose a Reddit marketing agency: ${SITE_URL}/how-to-choose-a-reddit-marketing-agency
- Sources for every statistic on the site: ${SITE_URL}/sources
`;
  return new Response(body, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
