import { homeMetadata } from "@/lib/meta";
import { HomeView } from "@/views/HomeView";

export const metadata = homeMetadata("tl");

export default function HomeTl() {
  return <HomeView lang="tl" />;
}
