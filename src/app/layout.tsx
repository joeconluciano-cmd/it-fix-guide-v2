import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/data/site";
import { ThemeProvider, themeInitScript } from "@/components/ThemeProvider";
import { dict } from "@/data/i18n";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: dict.en.title, template: `%s | ${site.name}` },
  description: dict.en.description,
  keywords: ["IT troubleshooting", "IT support", "fix wifi", "printer offline", "password reset", "help desk", "self-help"],
  authors: [{ name: site.author, url: site.authorUrl }],
  openGraph: { siteName: site.name },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#060814" },
    { media: "(prefers-color-scheme: light)", color: "#9fd2f2" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className="antialiased">
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-dvh">
        <div className="sky" aria-hidden="true" />
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
