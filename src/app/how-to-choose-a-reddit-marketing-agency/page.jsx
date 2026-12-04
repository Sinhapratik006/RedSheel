import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ClosingCTA from "../../components/ClosingCTA";
import JsonLd from "../../components/JsonLd";
import PageIntro from "../../components/PageIntro";
import SiteCanvas from "../../components/SiteCanvas";
import { FOUNDER, SITE_NAME, SITE_URL } from "../../config";
import { pageMeta } from "../../lib/meta";

const PATH = "/how-to-choose-a-reddit-marketing-agency";
const TITLE = "How to choose a Reddit marketing agency | Redsheel";
const DESCRIPTION =
  "What to ask before you hire a Reddit marketing agency: aged accounts, upvote buying, guarantees, who writes the posts and how subreddit rules really get enforced.";

export const metadata = pageMeta({ title: TITLE, description: DESCRIPTION, path: PATH });

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "How to choose a Reddit marketing agency",
  description: DESCRIPTION,
  datePublished: "2026-11-07",
  dateModified: "2026-11-07",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Person", name: FOUNDER },
  publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
};

// Written for the reader who is comparing agencies and is not ready to book yet.
// Every claim about how Redsheel works matches the homepage and the FAQ.
const questions = [
  "Whose accounts will post my content, and what happens to it if one is banned?",
  "What do you do when a post gets no votes?",
  "What exactly do you guarantee, and what do you report on?",
  "Who writes the posts, and do they read the subreddit first?",
  "Is any post reused across subreddits?",
  "How do you find out how a subreddit really enforces its rules?",
  "Who owns the posts, the comments and any subreddit you build?",
  "Will you tell me if Reddit isn't right for my category?",
];

export default function HowToChoosePage() {
  return (
    <SiteCanvas>
      <JsonLd data={articleSchema} />
      <PageIntro
        label="HOW TO CHOOSE"
        description="Eight things to check before you hire a Reddit marketing agency, and what a good answer sounds like."
      >
        How to choose a
        <br />
        <em>Reddit marketing agency.</em>
      </PageIntro>
      <section className="section article-section">
        <div className="container">
        <article className="article">
          <p className="article-lead">
            Reddit marketing is easy to sell and hard to do well. What separates a good agency from a
            bad one stays invisible until something goes wrong: a banned account, a removed post, a
            retainer that produced nothing you can find. We are a Reddit marketing agency, so read
            this knowing that. Where we say how we work, it is so you can compare.
          </p>

          <h2>Ask where the accounts come from</h2>
          <p>
            Some agencies keep an inventory of aged accounts, with a few years of history and enough
            karma to get past filters, and post your content through them. It works until Reddit or a
            moderator notices a pattern. Then the accounts are removed, often with your brand named in
            the posts.
          </p>
          <p>
            Ask whose accounts will post, how long they have been active, and what happens to your
            content if one is banned. A good answer comes from someone who uses Reddit and can talk
            about the subreddits in your category. A bad answer is a number of accounts.
          </p>

          <h2>Ask what they do when a post gets no votes</h2>
          <p>
            Bought upvotes, bots and engagement groups all break Reddit&apos;s rules, and Reddit
            catches them eventually. The vote count is also not what you are paying for. You are
            paying for the right people to read the post, for it to stay up, and for it to still show
            up in search months later. If the answer to a quiet post involves buying some votes, walk
            away.
          </p>

          <h2>Ask what they guarantee</h2>
          <p>
            Nobody can guarantee an outcome inside a community they don&apos;t control. An agency that
            guarantees rankings, a number of upvotes or zero removals is either buying engagement or
            hasn&apos;t posted enough to know better. Posts get removed sometimes, even for people who
            have posted on Reddit for ten years.
          </p>
          <p>
            What you can ask for is a guarantee about the work: how many posts, in which subreddits,
            and an honest report on what happened, including the posts that went nowhere.
          </p>

          <h2>Ask who writes the posts</h2>
          <p>
            Content generated at volume is easy to spot, and it gets filtered or ignored. Ask who
            reads the subreddit before writing, and whether the same post is ever reused in another
            community. It shouldn&apos;t be. Each subreddit has its own rules, its own tone and its own
            list of things it removes, so a post that works in one needs writing again for the next.
          </p>

          <h2>Ask how they know how the rules are enforced</h2>
          <p>
            A subreddit&apos;s rules are public, and they were never the hard part. What isn&apos;t
            written down is how they get applied. Posts that follow every rule get removed anyway.
            Spam filters swallow a submission with no notice. Many communities set karma and
            account-age thresholds they never list, and some tolerate a product mention while others
            bury it on sight.
          </p>
          <p>
            An agency that learns this by losing your posts is learning on your budget. Redsheel is
            run by a moderator of several of Reddit&apos;s larger subreddits, which means we see how
            enforcement works every week from the other side, and we know many of the moderators who
            run other communities. When something about a subreddit is unclear, we can ask instead of
            guessing. Ask any agency you talk to how they find out.
          </p>

          <h2>Ask who owns the work</h2>
          <p>
            The posts, the comments, the research and any subreddit built for you should be yours,
            and should stay yours if you stop working together. Work that ranks keeps paying after
            the retainer ends, so you want it to belong to you.
          </p>

          <h2>Ask whether Reddit is right for you at all</h2>
          <p>
            Reddit works when your buyers research before they buy. If people search your category
            with &ldquo;reddit&rdquo; on the end, or post asking what everyone is using, there is
            something to build on. If your category has almost nothing on Reddit, it won&apos;t do much
            for you. A good agency tells you that on the first call, and asks to see the threads that
            already exist about your category before it takes any money.
          </p>

          <h2>Eight questions for the first call</h2>
          <ol className="article-list">
            {questions.map((question) => (
              <li key={question}>
                <span className="vote-arrows" aria-hidden="true" />
                {question}
              </li>
            ))}
          </ol>

          <h2>How we answer them</h2>
          <p>
            We pick the subreddits, read the rules, and write each post for the community it is going
            into. Nothing is bought, automated or reused. Our posts have delivered more than 32
            million impressions. On a call we show you the threads that already exist about your
            category, what is ranking, and whether Reddit is worth your money. If it isn&apos;t, we say
            so.
          </p>
          <p className="article-links">
            <Link className="text-link" href="/services">
              What we do <ArrowUpRight size={15} />
            </Link>
            <Link className="text-link" href="/faq">
              More questions we get <ArrowUpRight size={15} />
            </Link>
          </p>
        </article>
        </div>
      </section>
      <ClosingCTA />
    </SiteCanvas>
  );
}
