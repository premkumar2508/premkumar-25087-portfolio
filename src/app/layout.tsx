import type { Metadata, Viewport } from "next";
import { Geist, Inter, JetBrains_Mono } from "next/font/google";
import { PROFILE } from "@/data/profile";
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

const seoTitle =
  "Premkumar A — Software Development Engineer | Full-Stack, Distributed Systems & GenAI";
const seoDescription =
  "Official portfolio of Premkumar A, a Software Development Engineer (SDE Intern at Tacbot Inc.) specializing in Full-Stack development (Next.js, TypeScript, React, Node.js), real-time distributed systems (Twinscape), and GenAI/RAG workflows.";

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.siteUrl),
  title: {
    default: seoTitle,
    template: "%s | Premkumar A",
  },
  description: seoDescription,
  applicationName: "Premkumar A Portfolio",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Premkumar A",
    "Premkumar A portfolio",
    "Premkumar A SDE",
    "Premkumar A developer",
    "Premkumar Tacbot",
    "Premkumar Sri Ramakrishna Engineering College",
    "premkumar2508",
    "premkumar-ece",
    "Software Development Engineer",
    "Full-Stack Developer",
    "Distributed Systems",
    "GenAI",
    "RAG",
    "Twinscape",
    "DevTrack",
    "Next.js",
    "TypeScript",
    "Node.js",
    "React",
  ],
  authors: [{ name: PROFILE.name, url: PROFILE.github }],
  creator: PROFILE.name,
  publisher: PROFILE.name,
  category: "technology",
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: PROFILE.siteUrl,
    title: seoTitle,
    description: seoDescription,
    siteName: "Premkumar A — Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Premkumar A — Software Development Engineer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Premkumar A — Software Development Engineer",
    description:
      "Full-Stack Engineering, Real-Time Distributed Systems & GenAI Workflows.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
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

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${PROFILE.siteUrl}/#person`,
      name: PROFILE.name,
      alternateName: ["Premkumar", "premkumar2508"],
      url: PROFILE.siteUrl,
      image: `${PROFILE.siteUrl}${PROFILE.portraitPath}`,
      email: `mailto:${PROFILE.email}`,
      telephone: PROFILE.phone,
      jobTitle: "Software Development Engineer Intern",
      description: seoDescription,
      address: {
        "@type": "PostalAddress",
        addressRegion: "Tamil Nadu",
        addressCountry: "IN",
      },
      worksFor: {
        "@type": "Organization",
        name: "Tacbot Inc.",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Sri Ramakrishna Engineering College",
      },
      sameAs: [PROFILE.github, PROFILE.linkedin],
      knowsAbout: [
        "TypeScript",
        "JavaScript",
        "Python",
        "SQL",
        "React",
        "Next.js",
        "Node.js",
        "Express.js",
        "REST APIs",
        "Socket.IO",
        "MQTT",
        "PostgreSQL",
        "MongoDB",
        "Redis",
        "Docker",
        "GitHub Actions",
        "Distributed Systems",
        "Retrieval-Augmented Generation",
        "Model Context Protocol",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${PROFILE.siteUrl}/#website`,
      url: PROFILE.siteUrl,
      name: "Premkumar A — Software Development Engineer",
      description: seoDescription,
      inLanguage: "en-IN",
      publisher: { "@id": `${PROFILE.siteUrl}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${PROFILE.siteUrl}/#profilepage`,
      url: PROFILE.siteUrl,
      name: seoTitle,
      mainEntity: { "@id": `${PROFILE.siteUrl}/#person` },
      isPartOf: { "@id": `${PROFILE.siteUrl}/#website` },
    },
  ],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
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
