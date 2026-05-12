import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Masters Kitchen & Events | Premium Catering & Event Planning",
  description:
    "Elevate your events with Masters Kitchen & Events. Premium catering services, bespoke event planning, and unforgettable culinary experiences for weddings, corporate events, and private celebrations.",
  keywords: [
    "catering",
    "event planning",
    "wedding catering",
    "corporate events",
    "private dining",
    "Masters Kitchen",
  ],
  openGraph: {
    title: "Masters Kitchen & Events",
    description: "Premium Catering & Event Planning",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
