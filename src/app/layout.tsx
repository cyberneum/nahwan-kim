import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const jetbrainsMono = localFont({
  src: [
    { path: "../fonts/JetBrainsMono-Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/JetBrainsMono-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-mono",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Nahwan Kim",
  description: "풀스택 & 임베디드 엔지니어 — Byteria 창립자",
  openGraph: {
    title: "Nahwan Kim",
    description: "풀스택 & 임베디드 엔지니어 — Byteria 창립자",
    url: "https://nahwan.kim",
    siteName: "nahwan.kim",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={`${jetbrainsMono.variable} ${nunito.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
