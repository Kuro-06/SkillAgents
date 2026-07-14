"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import type { TreeNode } from "@/lib/vault"

const TOP_ORDER = ["Plan", "Topics", "Projects", "Revision", "Grilling"]

function nodeHref(slug?: string) {
  return slug ? `/notes/${slug}` : "#"
}

function TreeItem({ node, depth, pathname }: { node: TreeNode; depth: number; pathname: string }) {
  const hasChildren = node.children.length > 0
  const [open, setOpen] = useState(depth < 1)
  const label = node.title || node.name.replace(/-/g, " ")

  if (!hasChildren && node.slug) {
    const href = nodeHref(node.slug)
    const active = pathname === href
    return (
      <Link href={href} className={`nav-link ${active ? "active" : ""}`} style={{ paddingLeft: 10 + depth * 12 }}>
        <span style={{ opacity: 0.5 }}>·</span>
        <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{label}</span>
      </Link>
    )
  }

  return (
    <div>
      <button
        onClick={() => setOpen((o) => !o)}
        className="nav-link"
        style={{ paddingLeft: 10 + depth * 12, width: "100%", background: "none", border: "none", cursor: "pointer", textAlign: "left" }}
      >
        <span style={{ width: 12, display: "inline-block", transform: open ? "rotate(90deg)" : "none", transition: "transform .15s" }}>›</span>
        <span style={{ fontWeight: 600, color: "var(--fg)" }}>{label}</span>
      </button>
      {open && node.children.map((c) => <TreeItem key={c.name} node={c} depth={depth + 1} pathname={pathname} />)}
    </div>
  )
}

export function Sidebar({ tree }: { tree: TreeNode[] }) {
  const pathname = usePathname()
  const sorted = [...tree].sort((a, b) => {
    const ai = TOP_ORDER.indexOf(a.name)
    const bi = TOP_ORDER.indexOf(b.name)
    return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi)
  })

  return (
    <aside className="sidebar">
      <Link href="/" className="brand" style={{ textDecoration: "none" }}>
        <div className="brand-mark">MP</div>
        <div>
          <div className="brand-title">MyPlan</div>
          <div className="brand-sub">Interview Prep</div>
        </div>
      </Link>

      <Link href="/" className={`nav-link ${pathname === "/" ? "active" : ""}`}>
        <span>◈</span> Dashboard
      </Link>
      <Link href="/plan" className={`nav-link ${pathname === "/plan" ? "active" : ""}`}>
        <span>◷</span> 20-Day Plan
      </Link>

      {sorted.map((group) => (
        <div key={group.name}>
          <div className="nav-group-label">{group.name.replace(/-/g, " ")}</div>
          {group.children.map((c) => (
            <TreeItem key={c.name} node={c} depth={0} pathname={pathname} />
          ))}
          {group.slug && (
            <Link href={nodeHref(group.slug)} className="nav-link" style={{ paddingLeft: 10 }}>
              {group.title || group.name}
            </Link>
          )}
        </div>
      ))}
    </aside>
  )
}
