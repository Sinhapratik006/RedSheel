import { Parallax } from "./Motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { COPYRIGHT_YEAR, EMAIL, FOUNDER, SOCIALS } from "../config";
import Logo from "./Logo";

// X and LinkedIn. A link without a URL in config.js stays out of the footer, so
// a missing profile never shows as a dead link. The Reddit profile is never linked.
const FOOTER_SOCIALS = [
  ["X", SOCIALS.x],
  ["LinkedIn", SOCIALS.linkedin],
].filter(([, href]) => href);

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <Link href="/" className="footer-brand" aria-label="Redsheel home">
            <Logo />
          </Link>
          <p>
            Organic Reddit marketing.
            <br />
            Founded by {FOUNDER}.
            <br />
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
          <nav aria-label="Footer navigation">
            <Link href="/services">What we do</Link>
            <Link href="/faq">FAQ</Link>
            <Link href="/how-to-choose-a-reddit-marketing-agency">How to choose an agency</Link>
            <Link href="/sources">Sources</Link>
            <Link href="/contact">
              Book a call <ArrowUpRight size={13} />
            </Link>
          </nav>
        </div>
        {FOOTER_SOCIALS.length > 0 && (
          <nav className="footer-social" aria-label="Social links">
            {FOOTER_SOCIALS.map(([label, href]) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer">
                {label} <ArrowUpRight size={13} />
              </a>
            ))}
          </nav>
        )}
        <Parallax
          className="footer-wordmark-depth"
          distance={55}
          horizontal={30}
        >
          <div className="footer-wordmark" aria-hidden="true">
            Redsheel
          </div>
        </Parallax>
        <div className="footer-bottom">
          <p>© {COPYRIGHT_YEAR} Redsheel. All rights reserved.</p>
          <a href="#main-content">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
