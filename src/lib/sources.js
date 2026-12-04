// Every statistic on the site, with a link to where it comes from.
// `verified: false` means the figure and link still need a check before launch.
// These figures move every quarter, so refresh them each time Reddit reports.
export const sources = [
  {
    id: "q2-2026-dau",
    name: "Reddit Q2 2026 results",
    date: "30 Jul 2026",
    url: "https://www.businesswire.com/news/home/20260730598707/en/",
    claim: "130.3 million daily active uniques, up 18% year on year.",
    verified: true,
  },
  {
    id: "q2-2026-wau",
    name: "Reddit Q2 2026 results",
    date: "30 Jul 2026",
    url: "https://www.businesswire.com/news/home/20260730598707/en/",
    claim: "514.6 million weekly active uniques, up 24% year on year.",
    verified: true,
  },
  {
    id: "reddit-search",
    name: "Reddit Q4 2025 shareholder letter",
    date: "Q4 2025",
    url: "https://investor.redditinc.com/financial-information/quarterly-results",
    claim: "Around 80 million weekly users of Reddit's own search. Reddit did not repeat this figure in its Q2 2026 letter.",
    verified: false,
  },
  {
    id: "subreddits",
    name: "Reddit, as cited in third-party statistics roundups",
    date: "2026",
    url: "https://redditinc.com/",
    claim: "Roughly 138,000 active subreddits.",
    verified: false,
  },
  {
    id: "redsheel-impressions",
    name: "Redsheel campaign reporting",
    date: "2026",
    url: null,
    claim: "More than 32 million impressions delivered across campaigns. This figure is ours, not public. It adds up the views Reddit reported on the posts and comments we published for clients.",
    ours: true,
    verified: false,
  },
  {
    id: "redsheel-karma",
    name: "The founder's Reddit account",
    date: "2026",
    url: null,
    claim: "More than 75,000 karma on the founder's Reddit account, who also moderates big subreddits. This figure is ours, not public.",
    ours: true,
    verified: false,
  },
  {
    id: "redsheel-subreddit",
    name: "Redsheel client work",
    date: "2026",
    url: null,
    claim: "One client's subreddit went from nothing to more than 5,000 weekly visitors. This figure is ours, not public.",
    ours: true,
    verified: false,
  },
];
