import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kavya Sri Eluri — QA Engineer Portfolio",
  description: "Quality Analyst | Automation Testing Enthusiast | Selenium & Python",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
