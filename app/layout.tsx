import type { ReactNode } from "react";
import "./globals.css";
import Providers from "./providers";
import Header from "../src/components/header";
import Footer from "../src/components/footer";

export const metadata = {
  title: "The Fry Hub",
  description: "KFC-style menu, deals, and cart experience built with Next.js",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Header />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}


