import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "@/components/theme-provider";
import "../styles/globals.css";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: `Share the Love - ${process.env.NEXT_PUBLIC_COUPLE_NAMES}`,
  description: "Share photos from the wedding celebration",
  icons: {
    icon: [
      {
        url: "/favicons/icons/favicon.ico",
      },
      {
        url: "/favicons/icons/favicon-32x32.png",
        type: "image/png",
      },
      {
        url: "/favicons/icons/favicon-16x16.png",
        type: "image/png",
      },
    ],
    apple: [
      {
        url: "/favicons/icons/favicon-180x180.png",
        type: "image/png",
      },
    ],
    other: [
      {
        url: "/favicons/icons/favicon-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        url: "/favicons/icons/favicon-310x310.png",
        sizes: "310x310",
        type: "image/png",
      },
    ],
  },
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
      className={`${playfairDisplay.variable} ${inter.variable}`}
    >
      <body className="font-sans antialiased bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
