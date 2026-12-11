import type { Metadata } from 'next';
import { Fraunces, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Larkspur Pizzeria & Café | Larkspur, Colorado",
  description:
    "Come experience our pizza, pasta, and other Italian favorites with the entire family in Larkspur, CO. Dine in, take out, DoorDash delivery, and Friday night Walleye fish fry.",
  openGraph: {
    title: "Larkspur Pizzeria & Café | Larkspur, Colorado",
    description:
      "Pizza, pasta, Italian favorites, beer & wine, and Friday night Minnesota Walleye Fish Fry at 8815 Spruce Mountain Road, Larkspur, CO.",
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Larkspur Pizzeria & Café | Larkspur, Colorado",
    description:
      "Pizza, pasta, Italian favorites, beer & wine, and Friday night Minnesota Walleye Fish Fry in Larkspur, CO.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fraunces.variable} ${plusJakarta.variable}`} suppressHydrationWarning>
      <body
        className="bg-white text-[#111111] font-sans antialiased selection:bg-[#1e7f43]/15 selection:text-[#111111]"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
