import { SITE_NAME } from "../config";

// Each page gets its own title, description, canonical URL and OG tags.
// og:image comes from the opengraph-image.jsx file next to each page.
export function pageMeta({ title, description, path }) {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
