// Falcoon fonts, stored in this folder, so the build never contacts Google.
// Both fonts are free to use and host (SIL Open Font License).
import localFont from "next/font/local";

export const dmSans = localFont({
  src: "./DMSans.woff2",
  weight: "100 1000",
  variable: "--font-dm-sans",
  display: "swap",
  fallback: ["Arial", "sans-serif"],
});

export const fraunces = localFont({
  src: [
    { path: "./Fraunces.woff2", weight: "100 900", style: "normal" },
    { path: "./Fraunces-Italic.woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--font-fraunces",
  display: "swap",
  fallback: ["Georgia", "serif"],
});
