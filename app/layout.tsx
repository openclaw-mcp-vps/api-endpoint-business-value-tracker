import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "API Endpoint Business Value Tracker",
  description: "Map API endpoint usage to revenue metrics. Identify which endpoints drive real business value."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="8121fd2e-c5a9-4e58-8a2e-f5ec2f5dcbd2"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
