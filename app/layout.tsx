import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";

import { CutInProvider } from "@/registry/heist/cut-in";
import { ToastProvider } from "@/registry/heist/toast";
import { WipeProvider } from "@/registry/heist/wipe";
import "./globals.css";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"] });

const description =
  "Loud, slanted React components you can install with shadcn. Comes with a skill that teaches Claude Code the style.";

export const metadata: Metadata = {
  metadataBase: new URL("https://heist-ui.vercel.app"),
  title: "Heist UI",
  description,
  openGraph: { title: "Heist UI", description, type: "website", url: "/" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0a0a0a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={archivo.variable}>
      <body className="overflow-x-clip font-sans antialiased">
        <WipeProvider>
          <ToastProvider>
            <CutInProvider>{children}</CutInProvider>
          </ToastProvider>
        </WipeProvider>
      </body>
    </html>
  );
}
