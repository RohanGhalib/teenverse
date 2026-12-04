import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Boba Drops Workshop — HTML & CSS Website Workshop",
  description:
    "Register for the Hack Club Bahawalpur × Teenverse Boba Drops workshop! Build your first website from scratch with HTML & CSS on Sunday, 6/12/2026 (12:00 PM – 3:00 PM) at Rohi eSkills Cafe. Free entry + refreshments (Teens 18 & below, own laptop compulsory).",
  keywords: [
    "Boba Drops",
    "Hack Club Bahawalpur",
    "Teenverse Boba",
    "HTML CSS Workshop Bahawalpur",
    "Rohi eSkills Cafe",
    "Teen Coders Pakistan",
  ],
  openGraph: {
    title: "Boba Drops — Hack Club Bahawalpur × Teenverse Workshop",
    description:
      "Learn HTML & CSS from scratch, ship a live website, and enjoy free refreshments & boba! Sunday 6/12/2026 @ Rohi eSkills Cafe (18 or Below — Teens Only!).",
    url: "https://teenverse.org/boba",
    siteName: "Teenverse",
    images: [
      {
        url: "/boba-poster.jpg",
        width: 768,
        height: 1024,
        alt: "Boba Drops HTML & CSS Workshop Poster — Hack Club Bahawalpur × Teenverse",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Boba Drops — Hack Club Bahawalpur × Teenverse Workshop",
    description:
      "Free hands-on HTML & CSS website workshop + refreshments for teens (18 & below) at Rohi eSkills Cafe, Bahawalpur!",
    images: ["/boba-poster.jpg"],
  },
};

export default function BobaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
