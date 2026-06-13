import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://smallest.dev"),
  title: "Smallest | Specialized AI Models for Enterprise",
  description:
    "We build specialized models trained on your data. Faster, cheaper, and more accurate than frontier APIs. You own the weights.",
  icons: { icon: "/favicon.ico" },
  openGraph: {
    title: "Smallest | Specialized AI Models for Enterprise",
    description:
      "We build specialized models trained on your data. Faster, cheaper, and more accurate than frontier APIs.",
    url: "https://smallest.dev",
    siteName: "Smallest",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Smallest | Specialized AI Models for Enterprise",
    description:
      "We build specialized models trained on your data. Faster, cheaper, and more accurate than frontier APIs.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col antialiased bg-page">
        {children}
      </body>
    </html>
  );
}
