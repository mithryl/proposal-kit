import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Consulting Proposal | Mithryl Labs",
  description: "Consulting proposal from Mithryl Labs",
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark h-full antialiased`}>
      <body className="min-h-full">
        <div className="fixed inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="ambient-orb ambient-orb-1" />
          <div className="ambient-orb ambient-orb-2" />
          <div className="ambient-orb ambient-orb-3" />
        </div>
        <div aria-hidden="true" className="mesh-field" />
        {children}
      </body>
    </html>
  );
}
