import type { Metadata, Viewport } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import "./globals.css"
import "katex/dist/katex.min.css"
import "highlight.js/styles/github-dark.css"
import { Sidebar } from "@/components/sidebar"
import { buildTree } from "@/lib/vault"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" })
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" })

export const metadata: Metadata = {
  title: "MyPlan — Internship Interview Prep",
  description: "A 20-day interactive plan to get interview-ready: DSA, OOP, ML/DS, CS fundamentals, and project defense.",
}

export const viewport: Viewport = {
  themeColor: "#0a0a0c",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const tree = buildTree()
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <body>
        <div className="shell">
          <Sidebar tree={tree} />
          <main className="content">{children}</main>
        </div>
      </body>
    </html>
  )
}
