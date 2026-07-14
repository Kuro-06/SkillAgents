import fs from "node:fs"
import path from "node:path"
import matter from "gray-matter"

// The Obsidian vault lives next to the web app.
export const VAULT_DIR = path.join(process.cwd(), "..", "vault")

export type NoteMeta = {
  slug: string // url-safe, "/"-joined path without .md
  relPath: string // path relative to vault (with .md)
  title: string
  frontmatter: Record<string, any>
}

export type TreeNode = {
  name: string
  slug?: string // present when this node is a note
  title?: string
  children: TreeNode[]
}

function walk(dir: string, base = VAULT_DIR): string[] {
  const out: string[] = []
  if (!fs.existsSync(dir)) return out
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      out.push(...walk(full, base))
    } else if (entry.isFile() && entry.name.endsWith(".md")) {
      out.push(path.relative(base, full))
    }
  }
  return out
}

export function relPathToSlug(relPath: string): string {
  return relPath.replace(/\.md$/, "").split(path.sep).join("/")
}

export function slugToRelPath(slug: string): string {
  return slug.split("/").join(path.sep) + ".md"
}

export function getAllNotes(): NoteMeta[] {
  const files = walk(VAULT_DIR)
  return files
    .map((relPath) => {
      const raw = fs.readFileSync(path.join(VAULT_DIR, relPath), "utf8")
      const { data } = matter(raw)
      const slug = relPathToSlug(relPath)
      const fileName = path.basename(relPath, ".md")
      return {
        slug,
        relPath,
        title: (data.title as string) || fileName,
        frontmatter: data,
      }
    })
    .sort((a, b) => a.relPath.localeCompare(b.relPath))
}

export function getNote(slug: string): { meta: NoteMeta; content: string } | null {
  const relPath = slugToRelPath(slug)
  const full = path.join(VAULT_DIR, relPath)
  if (!fs.existsSync(full)) return null
  const raw = fs.readFileSync(full, "utf8")
  const { data, content } = matter(raw)
  const fileName = path.basename(relPath, ".md")
  return {
    meta: {
      slug,
      relPath,
      title: (data.title as string) || fileName,
      frontmatter: data,
    },
    content,
  }
}

// Resolve an Obsidian-style [[wikilink]] to a slug by matching a note title or filename.
export function resolveWikiLink(target: string): string | null {
  const notes = getAllNotes()
  const clean = target.trim()
  const byTitle = notes.find((n) => n.title.toLowerCase() === clean.toLowerCase())
  if (byTitle) return byTitle.slug
  const byFile = notes.find(
    (n) => path.basename(n.relPath, ".md").toLowerCase() === clean.toLowerCase(),
  )
  return byFile ? byFile.slug : null
}

export function buildTree(): TreeNode[] {
  const notes = getAllNotes()
  const root: TreeNode = { name: "root", children: [] }
  for (const note of notes) {
    const parts = note.relPath.replace(/\.md$/, "").split(path.sep)
    let node = root
    parts.forEach((part, i) => {
      const isLeaf = i === parts.length - 1
      let child = node.children.find((c) => c.name === part)
      if (!child) {
        child = { name: part, children: [] }
        node.children.push(child)
      }
      if (isLeaf) {
        child.slug = note.slug
        child.title = note.title
      }
      node = child
    })
  }
  return root.children
}

// Get ordered list of daily plan notes (Plan/Day-01 ... Day-20).
export function getPlanDays(): NoteMeta[] {
  return getAllNotes()
    .filter((n) => /Plan\/Day-\d{2}/.test(n.slug))
    .sort((a, b) => a.slug.localeCompare(b.slug))
}
