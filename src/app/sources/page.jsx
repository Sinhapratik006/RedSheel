import SiteCanvas from "../../components/SiteCanvas";
import { sources } from "../../lib/sources";
import { pageMeta } from "../../lib/meta";

export const metadata = pageMeta({
  title: "Sources | Redsheel",
  description: "Every statistic on this site, with links to the original.",
  path: "/sources",
});

export default function SourcesPage() {
  return (
    <SiteCanvas>
      <section className="sources-page">
        <div className="container">
          <span className="eyebrow">
            <i className="status-dot" />
            SOURCES
          </span>
          <h1>Where our numbers come from.</h1>
          <p className="sources-intro">
            Every figure on this site comes from Reddit's own reporting or from
            public research. Each one is listed below with a link to the
            source. If a number is ours rather than public, it's marked as
            ours.
          </p>
          <ul className="sources-list">
            {sources.map((source) => (
              <li key={source.id} id={source.id}>
                <span className="meta-row">
                  {source.name} · {source.date}
                  {source.ours ? " · OURS" : ""}
                </span>
                <p>{source.claim}</p>
                {source.url && (
                  <a className="text-link" href={source.url} target="_blank" rel="noopener noreferrer">
                    {source.url.replace(/^https?:\/\//, "")}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </SiteCanvas>
  );
}
