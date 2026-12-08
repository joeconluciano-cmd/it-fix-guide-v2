import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/data/site";
import { ThemeProvider, themeInitScript } from "@/components/ThemeProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  keywords: ["IT troubleshooting", "IT support", "fix wifi", "printer offline", "password reset", "help desk", "self-help"],
  authors: [{ name: site.author, url: site.authorUrl }],
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", siteName: site.name, title: site.title, description: site.description },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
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
        <a
          href="#main"
          className="no-print glass fixed top-3 left-3 z-[60] -translate-y-24 rounded-full px-4 py-2 font-medium focus:translate-y-0"
        >
          Skip to content
        </a>
        <div className="sky" aria-hidden="true" />
        <ThemeProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
