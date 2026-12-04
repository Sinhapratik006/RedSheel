import { SITE_URL } from "../config";

export default function sitemap() {
  return ["/", "/services", "/faq", "/how-to-choose-a-reddit-marketing-agency", "/sources", "/contact"].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
  }));
}
