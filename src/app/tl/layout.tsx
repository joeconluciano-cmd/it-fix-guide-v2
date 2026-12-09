import type { Metadata } from "next";
import { site } from "@/data/site";
import { dict } from "@/data/i18n";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: { default: dict.tl.title, template: `%s | ${site.name}` },
  description: dict.tl.description,
};

export default function TagalogLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell lang="tl">{children}</SiteShell>;
}
