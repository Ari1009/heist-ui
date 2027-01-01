import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";

import { ResetColors } from "@/components/reset-colors";
import { CutInProvider } from "@/registry/heist/cut-in";
import { ToastProvider } from "@/registry/heist/toast";
import { WipeProvider } from "@/registry/heist/wipe";
import "./globals.css";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"] });

const title = "Heist UI: Persona 5 style React components";
const description =
  "Free React and Tailwind components inspired by the menus in Persona 5. Loud, slanted, and easy to edit. Install them with one command, or let Claude Code use them.";

export const metadata: Metadata = {
  metadataBase: new URL("https://heist-ui.vercel.app"),
  title,
  description,
  alternates: { canonical: "./" },
  openGraph: { title, description, type: "website", url: "/" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0a0a0a" };

// Puts saved colors back before anything is drawn, so the page never flashes red.
const savedColors = `try{const t=JSON.parse(localStorage.getItem("heist-ui-theme")||"{}"),k=["accent","on-accent","ink","paper"];if(k.every(n=>/^#[\\da-f]{6}$/i.test(t[n])))for(const n of k)document.documentElement.style.setProperty("--heist-"+n,t[n])}catch{}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={archivo.variable} suppressHydrationWarning>
      <body className="overflow-x-clip font-sans antialiased">
        <script dangerouslySetInnerHTML={{ __html: savedColors }} />
        <WipeProvider>
          <ToastProvider>
            <CutInProvider>{children}</CutInProvider>
          </ToastProvider>
        </WipeProvider>
        <ResetColors />
      </body>
    </html>
  );
}
