import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "DEVIL E SPORTS — Competitive starts here", description: "Tournament operations, player journeys, and the next level of competition." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }

