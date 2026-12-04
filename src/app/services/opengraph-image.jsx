import { ogImage, ogSize } from "../../lib/ogImage";

export const alt = "Redsheel";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage("What we do", "Reddit posts, comments and engagement, and your own subreddit");
}
