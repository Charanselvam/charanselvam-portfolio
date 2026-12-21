import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ChatFAB } from "@/components/ChatFAB";
import { ThemeProvider } from "next-themes";
import { ChatProvider } from "@/context/ChatContext";
import { PageTransition } from "@/components/PageTransition";
import { SITE_URL } from "@/lib/site";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

const TITLE = 'Charanselvam S | AI Integration Engineer, Insurance Platforms';
const DESCRIPTION =
  'AI Integration Engineer with 5+ years on an enterprise insurance policy-administration platform. Config-driven carrier integrations and AI-assisted tooling, shipped to production. Java and Spring Boot. 4 OCI AI certifications. Chennai, India.';

export const metadata: Metadata = {
  title: { default: TITLE, template: '%s | Charanselvam S' },
  description: DESCRIPTION,
  metadataBase: new URL(SITE_URL),
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: 'Charanselvam S',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <ChatProvider>
            <SmoothScroll>
              <Header />
              <main id="main-content">
              <PageTransition>{children}</PageTransition>
            </main>
              <Footer />
              <ChatFAB />
            </SmoothScroll>
          </ChatProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
