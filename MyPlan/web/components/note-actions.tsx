"use client"

import { useProgress } from "@/lib/use-progress"

export function NoteActions({ slug }: { slug: string }) {
  const { progress, toggle } = useProgress()
  const studied = !!progress.studied[slug]
  const needsRevision = !!progress.needsRevision[slug]

  return (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", margin: "0 0 22px" }}>
      <button className={`btn ${studied ? "primary" : ""}`} onClick={() => toggle("studied", slug)}>
        {studied ? "✓ Studied" : "Mark as studied"}
      </button>
      <button className={`btn ${needsRevision ? "primary" : ""}`} onClick={() => toggle("needsRevision", slug)}>
        {needsRevision ? "★ Flagged for revision" : "Flag for revision"}
      </button>
    </div>
  )
}
