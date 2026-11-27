import type { Metadata } from "next";
import PortfolioBackground from "./components/background/PortfolioBackground";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vibinson Raj G | Full Stack Developer",
  description: "Vibinson Raj G is a full stack developer and cybersecurity enthusiast based in Bengaluru, India.",
  authors: [{ name: "Vibinson Raj G" }],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body><PortfolioBackground />{children}</body>
    </html>
  );
}
