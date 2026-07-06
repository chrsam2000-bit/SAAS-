import type { Metadata } from "next";
import "./globals.css";

const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(appUrl),
  title: {
    default: "Launchpad — The SaaS starter kit",
    template: "%s · Launchpad",
  },
  description:
    "A production-ready SaaS starter kit with authentication, multi-tenant organizations, billing and a polished dashboard. Built with Next.js, TypeScript, Tailwind and Prisma.",
  openGraph: {
    title: "Launchpad — The SaaS starter kit",
    description:
      "Ship your SaaS faster with auth, organizations, billing and a dashboard out of the box.",
    url: appUrl,
    siteName: "Launchpad",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
