import localFont from "next/font/local";

export const fontSans = localFont({
  src: [
    { path: "../assets/fonts/plex-sans-400.woff2", weight: "400", style: "normal" },
    { path: "../assets/fonts/plex-sans-500.woff2", weight: "500", style: "normal" },
    { path: "../assets/fonts/plex-sans-600.woff2", weight: "600", style: "normal" },
    { path: "../assets/fonts/plex-sans-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-sans-src",
  display: "swap",
  preload: true,
  fallback: ["system-ui", "Segoe UI", "Arial", "sans-serif"],
});

export const fontDisplay = localFont({
  src: "../assets/fonts/days.woff2",
  weight: "400",
  style: "normal",
  variable: "--font-display-src",
  display: "swap",
  preload: true,
  fallback: ["IBM Plex Sans", "system-ui", "sans-serif"],
  adjustFontFallback: false,
});
