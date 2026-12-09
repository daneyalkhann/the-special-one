import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "The Main Character ✨", description: "Because today, the world revolves around you." };
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}