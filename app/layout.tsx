import type { Metadata, Viewport } from "next"
import localFont from "next/font/local"
import type { ReactNode } from "react"
import { seo } from "@/content/site"
import "./globals.css"

const poster = localFont({ src: "./fonts/poller-one.woff2", variable: "--font-poster", weight: "400" })
const hand = localFont({ src: "./fonts/patrick-hand-sc.woff2", variable: "--font-hand", weight: "400" })
const text = localFont({ src: "./fonts/overpass.woff2", variable: "--font-text", weight: "100 900" })

const { title, description, url } = seo

/** The share picture and icons are the image files in this folder. */
export const metadata: Metadata = {
  metadataBase: new URL(url),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: title.split(",")[0], type: "website" },
  twitter: { card: "summary_large_image" },
}

export const viewport: Viewport = { themeColor: "#123a6b" }

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${poster.variable} ${hand.variable} ${text.variable}`}>
      <body>{children}</body>
    </html>
  )
}
