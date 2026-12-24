import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Anshul's Portfolio",
  description: "Modern Portfolio Website",
  icons: {
    icon: "/Hexagonal.png",
    shortcut: "/Hexagonal.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className={`${geistSans.className} ${geistMono.className} bg-zinc-950 text-zinc-100 antialiased`}>
        <div className="app-shell">
          <Sidebar />
          <div className="app-content">
            <main className="app-main">{children}</main>
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
