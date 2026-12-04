# Launch checklist

Do these in order. The domain has to move before the pages drop `noindex`, because removing it first would get the staging URL indexed.

1. **Move the domain.** Add redsheel.com to the Vercel project and wait until it serves the site.
2. **Flip the tags and the redirect in one deploy.** Set `NEXT_PUBLIC_SITE_URL=https://redsheel.com` and `REDIRECT_STAGING_TO_LIVE=1` in Vercel, then redeploy. `NEXT_PUBLIC_` variables are fixed at build time, so the redeploy is what applies them. `IS_LIVE` in `src/config.js` then switches every page from `noindex, nofollow` to `index, follow, max-image-preview:large, max-snippet:-1`. The same variable moves the canonical URLs, `og:url`, `og:image`, `sitemap.xml`, `robots.txt` and `llms.txt` to redsheel.com, and redsheel.whynesspower.com answers with a 301 to the same path on redsheel.com.
3. **Check the live source.** Open the page source on redsheel.com and confirm the robots tag reads `index, follow, max-image-preview:large, max-snippet:-1` and the canonical starts with `https://redsheel.com`. Open `https://redsheel.com/robots.txt` and confirm it lists GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot and Google-Extended, with the sitemap line on redsheel.com.
4. **Tell the search engines.** Add the Search Console and Bing verification codes as `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` and `NEXT_PUBLIC_BING_SITE_VERIFICATION`, then redeploy. Submit `https://redsheel.com/sitemap.xml` in both. In Search Console, request indexing for the homepage and `/how-to-choose-a-reddit-marketing-agency` one at a time. Bing's index feeds ChatGPT search, so don't skip Bing.
5. **Check analytics.** Plausible tracks by hostname and follows `SITE_URL`, so the redsheel.com domain has to be added to the Plausible account.
6. **Check the machine-readable files.** Open `https://redsheel.com/llms.txt`, and run the homepage, `/faq` and `/services` through a structured-data test for the Organization, FAQPage and Service schema.

The founder's Reddit profile stays off the site. Don't add it to `SOCIALS` in `src/config.js`.
