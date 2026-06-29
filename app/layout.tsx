import type { Metadata } from "next";
import { Space_Grotesk, Poppins } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";
import { LanguageProvider } from "@/components/LanguageContext";
import BackToTop from "@/components/BackToTop";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["300", "400", "500", "600", "700"],
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Premium Portfolio | Awwwards Winning",
  description: "A world-class personal portfolio website.",
  keywords: ["Portfolio", "Frontend Developer", "UI/UX Designer", "Web Developer"],
  openGraph: {
    title: "Premium Portfolio | Frontend Architect",
    description: "Senior UI/UX Designer & Frontend Architect building digital experiences.",
    url: "https://yourportfolio.com",
    siteName: "Premium Portfolio",
    images: [
      {
        url: "https://picsum.photos/seed/portfolio/1200/630",
        width: 1200,
        height: 630,
        alt: "Portfolio Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Premium Portfolio | Frontend Architect",
    description: "Senior UI/UX Designer & Frontend Architect building digital experiences.",
    images: ["https://picsum.photos/seed/portfolio/1200/630"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${poppins.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <body
        className="font-poppins bg-background text-foreground selection:bg-primary selection:text-white overflow-x-hidden"
        suppressHydrationWarning
      >
        <LanguageProvider>
          <ThemeProvider>
            {children}
            <BackToTop />
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
