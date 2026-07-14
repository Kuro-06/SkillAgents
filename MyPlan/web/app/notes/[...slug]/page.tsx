import Link from "next/link"
import { notFound } from "next/navigation"
import { getAllNotes, getNote, resolveWikiLink } from "@/lib/vault"
import { Markdown } from "@/components/markdown"
import { NoteActions } from "@/components/note-actions"

export const dynamic = "force-static"

export function generateStaticParams() {
  return getAllNotes().map((n) => ({ slug: n.slug.split("/") }))
}

function preprocessWikiLinks(md: string): string {
  return md.replace(/\[\[([^\]]+)\]\]/g, (_m, inner: string) => {
    const [rawTarget, alias] = inner.split("|")
    const target = rawTarget.split("#")[0].trim()
    const label = (alias || rawTarget).trim()
    const slug = resolveWikiLink(target)
    if (slug) return `[${label}](/notes/${slug})`
    return `[${label}](#broken:${encodeURIComponent(target)})`
  })
}

export default async function NotePage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params
  const joined = slug.join("/")
  const note = getNote(joined)
  if (!note) notFound()

  const processed = preprocessWikiLinks(note.content)
  const fm = note.meta.frontmatter
  const tags: string[] = Array.isArray(fm.tags) ? fm.tags : []
  const crumbs = joined.split("/")

  return (
    <article>
      <div className="crumb">
        <Link href="/">Dashboard</Link>
        {crumbs.map((c, i) => (
          <span key={i}> / {c.replace(/-/g, " ")}</span>
        ))}
      </div>

      {tags.length > 0 && (
        <div className="tag-row">
          {tags.map((t) => (
            <span key={t} className="pill">
              #{t}
            </span>
          ))}
        </div>
      )}

      <NoteActions slug={joined} />
      <Markdown content={processed} />
    </article>
  )
}
