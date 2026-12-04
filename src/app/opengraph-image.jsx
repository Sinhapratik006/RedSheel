import { ogImage, ogSize } from "../lib/ogImage";

export const alt = "Redsheel";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage("We get you into the threads where people make up their minds.", "Organic Reddit marketing");
}
