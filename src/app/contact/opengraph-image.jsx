import { ogImage, ogSize } from "../../lib/ogImage";

export const alt = "Redsheel";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage("Book a call", "Tell us about your product and we'll show you what's already on Reddit");
}
