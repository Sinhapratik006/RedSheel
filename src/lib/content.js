// All site copy for Redsheel: the Round 3 spec, changed by the client's change
// list of 21 October 2026. Plain sentences, contractions, no em dashes. If a
// line needs to change for layout, flag it rather than rewriting it.

export const hero = {
  eyebrow: "ORGANIC REDDIT CAMPAIGNS",
  // Round 3 offers three H1 options. Option A is set in Hero.jsx. The client's
  // list of 23 November dropped the sub line, so the H1 stands on its own.
  proof:
    "Run by a Redditor with 75,000+ karma who moderates big subreddits.",
};

// Example threads for the hero post-card stack. They are illustrations, not
// client work, so they use plausible communities and no real brands.
export const heroPosts = [
  {
    sub: "r/devtools",
    title: "moved off our old CI last month, what's everyone running now?",
    votes: "412",
    comments: "87 comments",
    age: "8 months ago",
    note: "Posted 8 months ago · still the top result",
  },
  {
    sub: "r/SaaS",
    title: "what are you all actually using for onboarding emails?",
    votes: "268",
    comments: "54 comments",
    age: "5 months ago",
  },
  {
    sub: "r/analytics",
    title: "is the paid tier worth it, honest answers only",
    votes: "139",
    comments: "31 comments",
    age: "3 months ago",
  },
];

// Block 3: one row of three numbers under the hero. Each links to /sources.
export const proofBand = {
  stats: [
    {
      value: "32M+",
      label: "impressions delivered across campaigns",
      source: "redsheel-impressions",
    },
    {
      value: "more than 80,000",
      label: "karma, and mod on some of Reddit's biggest subreddits",
      source: "redsheel-karma",
    },
    {
      value: "0 to 15,000+",
      label: "weekly visitors on a subreddit we built from nothing",
      source: "redsheel-subreddit",
    },
  ],
};

export const problem = {
  number: "01",
  eyebrow: "THE PROBLEM",
  title: "Any of this sound familiar?",
  cards: [
    "There's a thread about us that comes up before our own site does, and we've got no idea what to do about it.",
    "We tried Reddit and got banned. Or an agency tried it for us, got the account banned, and we're still paying for it.",
    "ChatGPT never mentions us. It names three competitors when someone asks about our category and we don't know how that gets decided.",
    "We're spending on ads that stop working the day we stop paying, and we want something that keeps running.",
  ],
  line: "All four have the same fix, and it isn't a bigger ad budget.",
};

// Each stat is Reddit's own reported figure. `source` matches an id in sources.
export const redditStats = [
  {
    value: "130M",
    label: "people on Reddit every day, as of Q2 2026, up 18% on last year",
    source: "q2-2026-dau",
  },
  {
    value: "514M",
    label: "every week, the first time it's crossed half a billion",
    source: "q2-2026-wau",
  },
  {
    value: "80M",
    label: "people using Reddit's own search bar every week, as of Q4 2025",
    source: "reddit-search",
  },
  {
    value: "138,000",
    label: "active subreddits",
    source: "subreddits",
  },
];

// Block 5: how most Reddit marketing gets done, against how we do it. The four
// Reddit figures sit in a thin strip above the columns.
export const comparison = {
  number: "02",
  eyebrow: "TWO WAYS TO DO THIS",
  title: "How most Reddit marketing gets done.",
  oldLabel: "THE OLD WAY",
  oldWay: [
    "Rent a thousand aged accounts and hope nobody checks",
    "Drop the same link across forty subreddits in a week",
    "Buy upvotes, get the thread removed, lose the account",
    "Run ads that stop working the day you stop paying",
  ],
  newLabel: "HOW WE DO IT",
  newWay: [
    "Posts written by someone the community already trusts",
    "One thread, written properly, still ranking eight months later",
    "Your product named in what ChatGPT says about your category",
    "Every post and its status visible to you in a shared dashboard",
    "Nothing bought, nothing automated, nothing that gets you banned later",
    "Work that keeps paying after the retainer ends",
  ],
  closing:
    "The left column is faster. It also gets accounts banned.",
};

// The thread shown beside the four problems. It is an example thread, not a
// client's, and uses placeholder usernames for the commenters. A real screenshot
// (SCREENSHOTS.thread in config.js) replaces it when one exists.
export const threadExample = {
  subreddit: "r/ExperiencedDevs",
  caption: "11 months old · 63 comments · still on page one",
  thread: {
    author: "u/quietmigration",
    title: "we replaced our error tracking after six years, writing up what we found",
    votes: "326",
    age: "11 months ago",
    comments: [
      {
        points: "214",
        text: "Used the same tool for two years. Support was good but the price jumped last spring and I started looking again.",
        replies: [
          {
            points: "96",
            text: "Same. There's a longer thread in the other sub with everyone who switched and why.",
          },
        ],
      },
      {
        points: "158",
        text: "Honestly the cheaper one does the basics fine. Worth a trial before committing to anything.",
      },
    ],
  },
};

// Three services, in the order the client set. Subreddit building sits third.
// `home` is the one line for the homepage. `body` is the services page copy.
// `id` is the anchor on /services that the nav dropdown links to.
export const servicesLabel = { number: "03", eyebrow: "THE WORK" };

export const services = [
  {
    id: "reddit-posts",
    title: "Reddit posts",
    home: "We write and publish in the subreddits your buyers read, in whatever format that community actually responds to.",
    body: [
      "We pick the subreddits, read the rules, and write posts that belong there. Different communities want different things, so a post that does well in one gets written differently for another.",
      "Your brand can be named in the post. What matters is that the post is worth reading on its own.",
    ],
  },
  {
    id: "comments",
    title: "Comments and engagement",
    home: "We work the threads your category already has, including the ones posted before your company existed.",
    body: [
      "Plenty of the threads deciding your category are already ranking on Google. Getting into those is different work from starting new ones, and it's often faster.",
      "We also handle the replies on everything we post. A thread that nobody tends to dies.",
    ],
  },
  {
    id: "your-own-subreddit",
    title: "Your own subreddit, built and run",
    home: "We build your subreddit from nothing and run it end to end.",
    body: [
      "Once enough people are asking about your product, they need somewhere to ask. We set the subreddit up, write the posts that fill it, moderate it, and grow it.",
      "This isn't a community manager sitting in someone else's sub. It's the whole thing, handled. One client's went from zero to more than 5,000 visitors a week.",
    ],
  },
];

export const engagement = {
  number: "05",
  eyebrow: "HOW IT WORKS",
  title: "We work in posts.",
  // Three steps, no calendar. The audit step gets extra visual weight.
  lines: [
    {
      text: "In the first week you get a breakdown of your category on Reddit. What's being said about you, what's being said about your competitors, and which threads already rank.",
    },
    {
      text: "Then an agreed number of posts a month in the subreddits we pick for you, with every post and its status visible to you in a shared dashboard and updates landing in your Slack.",
    },
    {
      label: "THE MONTHLY AI AUDIT",
      text: "Every month you get a report, and an AI audit showing what ChatGPT and Perplexity say about your category and how it's moved since we started.",
      feature: true,
    },
  ],
  closing:
    "What it costs depends on how many posts and how many communities. We'll give you the number on the call.",
};

// Example posts for the feed beside the dashboard line. Like the hero cards,
// they illustrate the dashboard and are not client work.
export const feedPosts = [
  { sub: "r/devtools", title: "moved off our old CI last month", votes: "412", age: "8mo", status: "Live" },
  { sub: "r/SaaS", title: "what are you all using for onboarding emails", votes: "268", age: "3d", status: "Live" },
  { sub: "r/analytics", title: "honest thoughts after a year on the paid tier", votes: "0", age: "Thu", status: "Scheduled" },
];

// Block 4: why Redsheel over another agency. Four claims, each with its own
// paragraphs. No Reddit profile link in here, and no karma figure: the proof band
// and the founder block carry that. `callout` sits in its own full-width row above
// the four claims, as the client's list of 23 November asks.
export const whyUs = {
  number: "04",
  eyebrow: "WHY REDSHEEL OVER ANOTHER AGENCY",
  title: "Run by a Redditor, not a marketer who read about Reddit.",
  callout: "No other Reddit marketing agency is run from inside the mod queue.",
  items: [
    {
      heading: "We moderate big subreddits. We know the people moderating the rest.",
      body: [
        "Redsheel is run by a moderator of several of Reddit's bigger communities. That means we know a lot of the people running the others, so when something about a subreddit isn't clear we can ask instead of guessing.",
      ],
    },
    {
      heading: "Rules are published. Enforcement isn't.",
      body: [
        "Anyone can read a subreddit's rules, and the rules were never the hard part. What's never written down is how they actually get applied.",
        "Posts that follow every rule and get removed anyway. Spam filters that eat a submission with no notice. Karma and account-age thresholds no sub lists publicly. Which communities tolerate a product mention and which bury it on sight.",
        "Most agencies learn that by losing your posts. We see it every week from the other side.",
      ],
    },
    {
      heading: "The content is the actual product.",
      body: [
        "Nothing generated at volume. Every post is written by a person who read the subreddit first, in the format that community responds to, and never reused across subs. Slower, and it's why the posts stay up. More than 32 million impressions so far.",
      ],
    },
    {
      heading: "No shortcuts, and we'll say so when Reddit isn't the answer.",
      body: [
        "No bought upvotes, no bots, no aged account inventory, no same link across forty subreddits. Some categories have nothing worth building on Reddit, and we'd rather tell you on the call than take a retainer to find out.",
      ],
    },
  ],
};

export const testimonials = {
  eyebrow: "WHAT CLIENTS SAID",
};

export const founder = {
  number: "06",
  eyebrow: "WHO'S DOING THIS",
  title: "Hi, I'm Shreyansh.",
  body: [
    "I've been on Reddit for years. More than 75,000 karma, and I moderate some of the bigger subreddits, which means I spend part of my week on the other side of the queue removing the kind of posts most agencies try to sneak past it.",
    "That's the whole reason Redsheel works. I'm not guessing at what these communities will tolerate. I've spent years watching what they remove.",
    "I built this because every Reddit agency I looked at was renting a thousand aged accounts and calling it strategy. That gets brands banned. It just takes a few months.",
  ],
};

export const fit = {
  good: [
    "Any product people already discuss or compare on Reddit",
    "Teams happy to give it a few months, or at least a month to prove itself",
    "Companies who want steady growth rather than one spike",
  ],
  bad: [
    "You need results in three weeks",
    "Your category has almost nothing on Reddit",
    "You're looking for the cheapest option",
  ],
};

// The case-study line used to be its own section. It now closes the final CTA.
export const finalCta = {
  number: "07",
  title: "Send us your product and we'll go look.",
  body: [
    "Send us your product and the two or three competitors you keep getting compared to. On the call we'll show you the threads that already exist, what's ranking, and whether Reddit is worth your money. If it isn't, we'll say so.",
    "We'll also take you through campaigns we've run in your category. What we posted, what it did, and the ones that went nowhere.",
  ],
  small: "Usually a reply within a day.",
};

// The entries marked `home` show on the homepage accordion, in this order.
export const faqLabel = { number: "08", eyebrow: "FAQ" };

export const faqs = [
  {
    q: "Will our accounts get banned?",
    a: "Your own accounts aren't at risk, because we don't run campaigns through them. Posts do get removed sometimes. That happens to everyone on Reddit, including people who've been posting there for ten years. What gets accounts banned is volume, repetition and obvious promotion, and none of that is how we work. If an agency promises you zero removals, they either haven't posted enough to know better or they're lying.",
    home: true,
  },
  {
    q: "How long until we see results?",
    a: "Month one is research and the first posts. Month two you'll start seeing traffic. Month three is usually when threads settle into Google results and things start compounding. If someone tells you two weeks, they're planning to spam and you'll be dealing with the cleanup.",
    home: true,
  },
  {
    q: "Do you guarantee results?",
    a: "No. We guarantee the work, which means the volume, the writing, and honest reporting on what happened including the posts that went nowhere. Reddit is a community and nobody can guarantee an outcome inside one. The agencies that do are buying upvotes.",
    home: true,
  },
  {
    q: "Who approves what goes out?",
    a: "You can review everything before it posts, or leave us to it and read the monthly report. Most clients check everything for the first month and relax once they trust the writing.",
    home: true,
  },
  {
    q: "What does it cost?",
    a: "It depends on how many posts and how many communities, so we quote after the first call rather than publish packages. You'll get the number on that call, not after three follow-ups. We'd rather run a few months so the posts have time to compound, but if you want to start with a single month to see whether we're any good, that's fine too.",
    home: true,
  },
  {
    q: "Are you actually Reddit moderators?",
    a: "Yes. Redsheel is run by a moderator of several of Reddit's larger subreddits, which also means we know many of the moderators running others. No other Reddit marketing agency can say that. A subreddit's rules are public. How they actually get enforced isn't, and we see that side of it every week.",
    home: true,
  },
  {
    q: "What makes your Reddit content different from other agencies?",
    a: "Every post is written by a person who reads the subreddit first, in the format that community actually responds to. Nothing is generated at volume, nothing is bought, and nothing gets reused across subreddits. Our posts have delivered more than 32 million impressions.",
    home: true,
  },
  {
    q: "Can we see case studies?",
    a: "On a call, yes. We don't publish them. Most of our work involves accounts and communities our clients would rather not see listed on a website, and the numbers don't mean much without the context around them. Book a call and we'll take you through campaigns in your category.",
  },
  {
    q: "Do you buy upvotes?",
    a: "No. No upvotes, no bots, no engagement pods, no shortcuts of any kind. Reddit catches all of it eventually and the account goes down with the brand attached to it. Every post we send out was written by a person who read the subreddit first, which is slower and it's the only version that holds.",
  },
  {
    q: "Will this work for our category?",
    a: "It works when your buyers research before they buy. If people search your category with \"reddit\" on the end, or post asking what everyone's actually using, Reddit will do something for you. If your category has almost nothing on Reddit, it won't, and we'll say that on the call instead of taking three months to find out.",
  },
  {
    q: "Do you post from our brand account?",
    a: "Usually not. A brand account posting in most communities gets filtered before anyone reads it. Founder content is the exception, where posting from your founder's own account is the entire point. We'll recommend the mix for your category after the first audit.",
  },
  {
    q: "Who owns the work?",
    a: "You do. Posts, comments, research, audits, any subreddit we build for you. All of it is yours and it stays yours if we stop working together.",
  },
  {
    q: "Do you work with our competitors?",
    a: "One client per category at a time. If we're already working with someone in your space, you'll hear it on the first call.",
  },
  {
    q: "Do we need our own subreddit?",
    a: "Not at the start. A branded subreddit is worth building once there are enough people already looking for somewhere to talk about your product. Before that it's an empty room. We can tell you which side of that line you're on, and set it up and run it when you're ready.",
  },
  {
    q: "How is this different from the other Reddit agencies?",
    a: "Our founder has 75,000+ karma and moderates big subreddits, so we're writing from inside these communities rather than guessing at them from outside. We've run campaigns across developer tools, fintech, consumer apps, marketplaces and creator businesses, so we know how different communities behave. And we don't put numbers on our website that a client wouldn't confirm.",
  },
  {
    q: "What do you need from us to start?",
    a: "Your product, your positioning, and the two or three competitors you keep getting compared to.",
  },
];

export const fundingStages = [
  "Pre-seed or bootstrapped",
  "Seed",
  "Series A",
  "Series B or later",
  "Profitable, no outside funding",
  "Agency or services business",
];
