import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Abbas Fares — Software Engineer",
  description: "Software engineer building thoughtful web products, backend systems and AI-powered experiences.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  openGraph: {
    title: "Abbas Fares — Software Engineer",
    description: "Selected work, engineering interests and experiments.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
