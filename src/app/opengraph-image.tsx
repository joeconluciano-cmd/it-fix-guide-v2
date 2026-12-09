import { dict } from "@/data/i18n";
import { ogSize } from "@/lib/ogCard";
import { homeOg } from "@/lib/ogImages";

export const alt = dict.en.title;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return homeOg("en");
}
