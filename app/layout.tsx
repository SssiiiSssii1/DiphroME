import type { Metadata } from "next";
import {
  Atkinson_Hyperlegible,
  Caveat,
  JetBrains_Mono,
  Noto_Naskh_Arabic,
  Patrick_Hand,
  Shantell_Sans,
} from "next/font/google";
import "./globals.css";
import "./chalk.css";

const shantell = Shantell_Sans({
  variable: "--font-shantell",
  subsets: ["latin"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  display: "swap",
});

const patrickHand = Patrick_Hand({
  variable: "--font-patrick",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const atkinson = Atkinson_Hyperlegible({
  variable: "--font-atkinson",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

const notoNaskhArabic = Noto_Naskh_Arabic({
  variable: "--font-noto-naskh",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://diphro-me.vercel.app"),
  title: {
    default: "Mohamed A. Abdel Fattah — Software Engineer",
    template: "%s — Mohamed A. Abdel Fattah",
  },
  description:
    "Backend developer with three years of experience, active open-source contributor, and a student of cybersecurity and bioinformatics — building technology that serves people.",
  authors: [{ name: "Mohamed A. Abdel Fattah", url: "https://github.com/SssiiiSssii1" }],
  creator: "Mohamed A. Abdel Fattah",
  keywords: [
    "backend developer",
    "NestJS",
    "open source",
    "cybersecurity",
    "bioinformatics",
    "philosophy",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Mohamed A. Abdel Fattah",
    title: "Mohamed A. Abdel Fattah — Software Engineer",
    description:
      "Backend developer with three years of experience, active open-source contributor, and a student of cybersecurity and bioinformatics — building technology that serves people.",
  },
  twitter: {
    card: "summary",
    title: "Mohamed A. Abdel Fattah — Software Engineer",
    description:
      "Backend developer, open-source contributor, and a student of cybersecurity and bioinformatics.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${shantell.variable} ${caveat.variable} ${patrickHand.variable} ${atkinson.variable} ${jetbrains.variable} ${notoNaskhArabic.variable} h-full`}
    >
      <body className="relative flex min-h-full flex-col">
        <div className="board-surface" aria-hidden="true" />
        <div className="board-frame" aria-hidden="true" />
        <noscript
          dangerouslySetInnerHTML={{
            __html:
              "<style>[data-reveal]{opacity:1 !important;transform:none !important}</style>",
          }}
        />
        <a
          href="#main"
          className="sr-only rounded border border-line-strong bg-elevated px-3 py-2 font-mono text-sm text-accent focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
