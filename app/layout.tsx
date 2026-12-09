import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import ThemedToaster from "@/components/ThemedToaster";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "SalonBook | Salon Appointment Booking",
  description:
    "Browse salon services, book appointments and pay securely online.",
};

// Runs before the page paints, so the saved theme is applied with no flash.
const themeScript = `(function(){try{var s=localStorage.getItem("salonbook-theme");var d=s?s==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;if(d)document.documentElement.classList.add("dark")}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${playfair.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans text-slate-800 antialiased">
        {children}
        <ThemedToaster />
      </body>
    </html>
  );
}
