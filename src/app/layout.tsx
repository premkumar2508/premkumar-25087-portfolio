import type { Metadata, Viewport } from "next";
import { Geist, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Premkumar A — Software Development Engineer | Full-Stack, Distributed Systems & GenAI",
  description:
    "Portfolio of Premkumar A, a Software Development Engineer building scalable full-stack applications, real-time distributed telemetry systems, and AI-assisted workflows.",
  keywords: [
    "Premkumar A",
    "Software Development Engineer",
    "Full-Stack Developer",
    "Distributed Systems",
    "GenAI",
    "Next.js",
    "TypeScript",
    "Node.js",
    "React",
    "Portfolio",
  ],
  authors: [{ name: "Premkumar A", url: "https://github.com/premkumar2508" }],
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    type: "website",
    title: "Premkumar A — Software Development Engineer",
    description:
      "Building scalable full-stack applications, real-time distributed systems, and AI-powered workflows.",
    siteName: "Premkumar A · Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Premkumar A — Software Development Engineer",
    description:
      "Full-Stack Engineering, Real-Time Distributed Systems & GenAI Workflows.",
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "CpRleYt1uBJv0CcUu9EpAYZjDhODOS3BB1zhWrAu-zY",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#080B12" },
    { media: "(prefers-color-scheme: light)", color: "#F8FAFC" },
  ],
  width: "device-width",
  initialScale: 1,
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('pk-theme');
    var theme = stored === 'light' || stored === 'dark' ? stored : 'dark';
    var root = document.documentElement;
    root.classList.remove('dark', 'light');
    root.classList.add(theme);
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
      lang="en"
      suppressHydrationWarning
      className={`${geist.variable} ${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-[#F8FAFC] text-[#0F172A] antialiased selection:bg-[#5B8CFF]/25 dark:bg-[#080B12] dark:text-[#F8FAFC] dark:selection:bg-[#5B8CFF]/30 dark:selection:text-[#F8FAFC]">
        {/* Persistent ultra-subtle architectural noise overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 bg-noise opacity-30 dark:opacity-60"
        />
        {children}
      </body>
    </html>
  );
}
