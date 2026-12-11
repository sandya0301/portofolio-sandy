import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { ThemeProvider } from "@/components/ui/ThemeProvider";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const siteTitle =
  "Sandya Hafifuddin Faristyo — UI/UX Designer & Web Development Enthusiast";
const siteDescription =
  "Personal portfolio of Sandya Hafifuddin Faristyo, an SIJA student interested in UI/UX design, front-end web development, and digital product design.";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://sandya-portfolio.vercel.app"
  ),
  title: {
    default: siteTitle,
    template: "%s — Sandya Hafifuddin Faristyo",
  },
  description: siteDescription,
  authors: [{ name: "Sandya Hafifuddin Faristyo" }],
  creator: "Sandya Hafifuddin Faristyo",
  openGraph: {
    type: "website",
    locale: "id_ID",
    title: siteTitle,
    description: siteDescription,
    siteName: "Sandya Hafifuddin Faristyo Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0A0C10" },
    { media: "(prefers-color-scheme: light)", color: "#F4F2EC" },
  ],
  width: "device-width",
  initialScale: 1,
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('sandya_portfolio_theme');
    if (saved === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`dark ${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen flex flex-col bg-canvas text-body bg-subtle-grid">
        <noscript>
          <style>{`#signature-loader{display:none!important}.reveal-item,[data-motion-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>

        <ThemeProvider>
          <MotionProvider>
            {/* Keyboard Accessibility Skip Link */}
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2.5 focus:font-mono focus:text-xs focus:font-semibold focus:uppercase focus:tracking-wider focus:text-white"
            >
              Skip to main content
            </a>

            <Navbar />

            <main id="main-content" className="flex-1">
              {children}
            </main>
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
