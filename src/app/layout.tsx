import type { Metadata } from "next";
import { Archivo, Courier_Prime } from "next/font/google";
import { TopBar } from "@/components/layout/top-bar";
import { cn } from "@/lib/utils";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-archivo",
});

const courierPrime = Courier_Prime({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-courier-prime",
});

export const metadata: Metadata = {
  title: "CircleTake",
  applicationName: "CircleTake",
  description: "Script to shot list to AI video takes. Circle the best take, export the cut.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={cn("dark h-full", archivo.variable, courierPrime.variable)}>
      <body className="flex min-h-full flex-col">
        <TopBar />
        {children}
      </body>
    </html>
  );
}
