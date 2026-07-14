"use client"

import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import remarkMath from "remark-math"
import rehypeKatex from "rehype-katex"
import rehypeHighlight from "rehype-highlight"
import Link from "next/link"

export function Markdown({ content }: { content: string }) {
  return (
    <div className="prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeKatex, rehypeHighlight]}
        components={{
          a({ href, children, ...props }) {
            const url = href || ""
            if (url.startsWith("/notes/")) {
              return (
                <Link href={url} className="wikilink">
                  {children}
                </Link>
              )
            }
            if (url.startsWith("#broken:")) {
              return (
                <span className="wikilink broken" title="Note not created yet">
                  {children}
                </span>
              )
            }
            const external = url.startsWith("http")
            return (
              <a href={url} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} {...props}>
                {children}
              </a>
            )
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}
