import { ogImage, ogSize } from "../../lib/ogImage";

export const alt = "Redsheel";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage("Reddit marketing FAQ", "Bans, timelines, guarantees, accounts, ownership and cost");
}
