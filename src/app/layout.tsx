import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";



export const metadata: Metadata = {
  title: 'Dahman Haute Couture | Exclusief maatwerk Antwerpen',
  description: 'Dahman Haute Couture biedt professionele retouches en exclusief maatwerk in Antwerpen. Waar vakmanschap en elegantie samenkomen.',
  openGraph: {
    "title": "Dahman Haute Couture",
    "description": "Exclusief maatwerk en retouches in Antwerpen.",
    "type": "website",
    "siteName": "Dahman Haute Couture"
  },
};

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${inter.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
