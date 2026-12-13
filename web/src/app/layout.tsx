import type { Metadata } from "next";
import { Kanit } from "next/font/google";
import "./globals.css";

const kanit = Kanit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "fluxterprise-skills — 35 Production Skills for AI Coding Agents",
  description:
    "35 engineering, workflow, security (Anti-REA), and design skills for AI coding agents — built for Flutter 3.50+ & web.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={kanit.className}>
      <body>{children}</body>
    </html>
  );
}
