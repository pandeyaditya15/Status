import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Status — FM26",
  description: "Press, media & room experience",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#0a0a0a] text-white">
        <div className="mx-auto flex min-h-full w-full max-w-[430px] flex-col bg-black sm:min-h-dvh sm:shadow-[0_0_80px_rgba(0,0,0,0.65)]">
          {children}
        </div>
      </body>
    </html>
  );
}
