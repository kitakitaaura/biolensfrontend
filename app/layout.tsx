import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BioLens - AI Protein Mutation Explorer",
  description: "Explore human protein mutations through retrieved biological evidence."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
