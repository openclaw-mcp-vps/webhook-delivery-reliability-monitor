import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Webhook Delivery Reliability Monitor",
  description: "Monitor webhook delivery success rates and failures. Track delivery attempts, retry logic, and failure patterns with real-time alerting."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="95238902-2976-4c94-9b56-fbf46a984b66"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
