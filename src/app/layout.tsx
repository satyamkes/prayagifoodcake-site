import type { Metadata } from "next";
import {
  Playfair_Display,
  Poppins,
  Great_Vibes,
  Outfit,
} from "next/font/google";
import { LanguageProvider } from "@/lib/i18n";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-script",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-heading",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PrayagiFood Cakes | Handcrafted Custom Cakes in Prayagraj",
  description:
    "Baked at the confluence of craft and taste. Custom birthday, wedding, photo, and theme cakes in Prayagraj with 24hr preorder delivery and 100% eggless options.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${playfair.variable} ${poppins.variable} ${greatVibes.variable} ${outfit.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('sangam-theme');if(t==='dark'){document.documentElement.classList.add('dark');}else{document.documentElement.classList.remove('dark');}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-screen bg-[#FAF6F0] text-espresso-deep antialiased selection:bg-maroon selection:text-white dark:bg-[#050406] dark:text-[#F6EFE6] dark:selection:bg-gold dark:selection:text-espresso-deep">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
