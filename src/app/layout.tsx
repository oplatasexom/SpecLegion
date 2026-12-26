import type { Metadata, Viewport } from "next";

import { env } from "@/shared/config/env";
import { fontDisplay, fontSans } from "@/shared/config/fonts";
import { QueryProvider } from "@/shared/lib/query-provider";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(env.NEXT_PUBLIC_SITE_URL),
  title: {
    default: "СпецЛегион — спецодежда, спецобувь и средства защиты",
    template: "%s · СпецЛегион",
  },
  description:
    "Спецодежда, спецобувь, средства индивидуальной защиты, пожарное оборудование и инструмент. Большой ассортимент, прямые поставки, доставка по России.",
  applicationName: "СпецЛегион",
  openGraph: {
    type: "website",
    siteName: "СпецЛегион",
    locale: "ru_RU",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#264065",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${fontSans.variable} ${fontDisplay.variable}`}>
      <body className="min-h-dvh antialiased">
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
