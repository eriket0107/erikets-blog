import "../globals.css";

import type { Metadata } from "next";
import { Roboto } from "next/font/google";

import { NextIntlClientProvider } from "next-intl";
import { getLocale } from "next-intl/server";
import { ThemeScript } from "@/scripts/ThemeScript";
import { Layout } from "@/components/Layout";

import NextTopLoader from "nextjs-toploader";

import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { cookies } from "next/headers";
import { themeKeyCookie } from "@/constants/cookies";
import { getSiteUrl } from "@/lib/seo/siteUrl";
import { cn } from "@/utils";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["100", "300", "400", "500", "700", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "Home",
    template: "%s | Coffee & Vanilla Code",
  },
  description: "Coffee & Vanilla Code",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    type: "website",
    siteName: "Coffee & Vanilla Code",
    title: "Coffee & Vanilla Code",
    description:
      "Erik Oliveira · Software Engineer. Software engineering, architecture, and daily craft.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Coffee & Vanilla Code",
    description:
      "Erik Oliveira · Software Engineer. Software engineering, architecture, and daily craft.",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  const theme =
    ((await cookies()).get(themeKeyCookie)?.value as
      "light" | "dark" | undefined) || "dark";

  return (
    <html
      lang={locale}
      data-theme={theme}
      className={theme}
      style={{ colorScheme: theme }}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body
        className={cn(
          `${roboto.className} relative flex min-h-dvh w-full flex-col overflow-x-clip antialiased`,
        )}
      >
        <NextTopLoader
          color="#3b82f6"
          height={3}
          crawl={true}
          crawlSpeed={200}
          initialPosition={0.08}
          easing="ease"
          speed={200}
          zIndex={1000}
          showAtBottom={false}
        />
        <NextIntlClientProvider>
          <Layout>{children}</Layout>
        </NextIntlClientProvider>
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
