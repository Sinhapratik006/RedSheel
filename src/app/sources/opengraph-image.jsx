import { ogImage, ogSize } from "../../lib/ogImage";

export const alt = "Redsheel";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage("Where our numbers come from", "Every statistic on this site, with links to the original");
}
