import type { Metadata } from "next";
import { Cormorant_Garamond, Jost, Montserrat, Nunito, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { GoogleReviewsSection } from "@/components/GoogleReviewsSection";
import { IntroSplash } from "@/components/IntroSplash";
import { introDecisionScript } from "@/lib/intro";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  display: "swap",
});

// Hotel home page hero headings only
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kannamundayil Residency | Luxurious Accommodation",
  description: "Nestled in the heart of Erattupetta and Poonjar, Kannamundayil Residency is a family-run tourist home that embodies the warmth and hospitality of Kerala.",
  icons: {
    icon: "/common/Kannamunda-logo_2.webp",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        {/* Decides before the page paints whether the home intro plays on this load */}
        <script dangerouslySetInnerHTML={{ __html: introDecisionScript() }} />
        <style
          dangerouslySetInnerHTML={{
            __html: ".intro-skip [data-intro-splash]{display:none!important}.intro-skip [data-nav-logo]{opacity:1!important}",
          }}
        />
      </head>
      <body
        className={`${cormorant.variable} ${jost.variable} ${montserrat.variable} ${playfair.variable} ${nunito.variable} antialiased min-h-screen flex flex-col bg-background text-[17px]`}
        style={{ fontFamily: "var(--font-nunito), 'Nunito', sans-serif" }}
      >
        <IntroSplash />
        <Navbar />
        <main className="flex-grow min-h-screen bg-cream">
          {children}
        </main>
        <GoogleReviewsSection />
        <Footer />
      </body>
    </html>
  );
}
