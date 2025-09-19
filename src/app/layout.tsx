import React from "react";
import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "StageStar - Acting Portfolio",
  description: "Next.js 15 + TailwindCSS",
};

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="en">
      <body>
        {/* Navbar */}
        <header className="fixed top-0 w-full bg-black/60 backdrop-blur-md z-50 shadow-lg">
          <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-5">
            <h1 className="text-2xl text-red-500 tracking-widest font-extrabold">StageStar</h1>
            <nav className="space-x-6 text-gray-300 font-medium">
              <Link href="/" className="hover:text-red-500 transition">Home</Link>
              <Link href="/about" className="hover:text-red-500 transition">About</Link>
              <Link href="/contact" className="hover:text-red-500 transition">Contact</Link>
            </nav>
          </div>
        </header>

        {/* Content */}
        <main className="pt-28 max-w-6xl mx-auto px-6">{children}</main>

        {/* Footer */}
        <footer className="mt-16 bg-gradient-to-r from-red-900 to-black text-gray-300 text-center py-8">
          <p className="text-sm tracking-wide">© 2025 StageStar — Bringing Stories to Life</p>
        </footer>
      </body>
    </html>
  );
};

export default RootLayout;
