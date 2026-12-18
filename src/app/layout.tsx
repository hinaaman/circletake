import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CircleTake",
  description: "Script to shot list to AI video takes. Circle the best take, export the cut.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
