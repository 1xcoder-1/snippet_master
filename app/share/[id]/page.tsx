import { db } from "@/db"
import { snippets } from "@/db/schema"
import { eq } from "drizzle-orm"
import { notFound } from "next/navigation"
import { LANGUAGE_NAMES } from "@/lib/editor-languages"
import { Language } from "@/lib/types"
import { CopyButton } from "./copy-button"

export default async function SharedSnippetPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  
  const snippet = await db.select().from(snippets).where(eq(snippets.id, id)).then(res => res[0])

  if (!snippet || snippet.visibility !== "public") {
    notFound()
  }

  // Check expiration
  if (snippet.expiresAt && new Date() > new Date(snippet.expiresAt)) {
    notFound() // Or a custom "Link Expired" page
  }

  const tags = Array.isArray(snippet.tags) ? snippet.tags : []
  const hasStyling = snippet.includeStyling !== "false"


  return (
    <div className={`min-h-screen ${hasStyling ? "bg-[#0c0c0e]" : "bg-white"} flex items-center justify-center p-4 selection:bg-blue-500/30`}>
      <div className={`w-full max-w-4xl ${hasStyling ? "bg-[#161618] border-zinc-800" : "bg-white border-zinc-200"} shadow-2xl rounded-2xl overflow-hidden flex flex-col border transition-all`}>
        {/* Header - Only if styling is included */}
        {hasStyling && (
          <div className="p-8 border-b border-zinc-800/50 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-[#161618] relative z-10">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="flex h-6 items-center rounded-full bg-blue-500/10 px-3 text-[10px] font-bold text-blue-400 ring-1 ring-inset ring-blue-500/20 uppercase tracking-widest">
                  {LANGUAGE_NAMES[snippet.language as Language] || snippet.language}
                </span>
                {snippet.category && (
                  <span className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wide">
                    {snippet.category}
                  </span>
                )}
              </div>
              <h1 className="text-3xl font-extrabold tracking-tight text-white mb-2">{snippet.title}</h1>
              {snippet.description && (
                <p className="text-zinc-400 text-sm max-w-xl leading-relaxed italic">"{snippet.description}"</p>
              )}
              
              {tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {tags.map((tag: string) => (
                    <span key={tag} className="text-[10px] font-bold text-zinc-600 bg-zinc-900 px-2 py-1 rounded-md border border-zinc-800">#{tag.toUpperCase()}</span>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <CopyButton content={snippet.code} />
            </div>
          </div>
        )}

        {!hasStyling && (
          <div className="p-4 border-b border-zinc-100 flex justify-between items-center bg-zinc-50/50">
             <h1 className="font-bold text-zinc-900">{snippet.title}</h1>
             <CopyButton content={snippet.code} />
          </div>
        )}

        {/* Code Editor Mock */}
        <div className={`relative ${hasStyling ? "bg-[#0c0c0e]" : "bg-white"} w-full text-left flex flex-col group/code overflow-hidden`}>
          {hasStyling && (
            <div className="h-12 border-b border-zinc-800/50 flex items-center px-6 gap-2.5 bg-[#0c0c0e]">
              <div className="w-3 h-3 rounded-full bg-[#ff5f56] shadow-sm shadow-red-900/20" />
              <div className="w-3 h-3 rounded-full bg-[#ffbd2e] shadow-sm shadow-yellow-900/20" />
              <div className="w-3 h-3 rounded-full bg-[#27c93f] shadow-sm shadow-green-900/20" />
              <div className="ml-auto text-[10px] text-zinc-600 font-bold uppercase tracking-widest opacity-60">SnippetMaster v2.0</div>
            </div>
          )}
          <div className="relative overflow-x-auto">
            {hasStyling && <div className="absolute inset-0 bg-linear-to-b from-white/2 to-transparent pointer-events-none" />}
            <pre className={`p-8 font-mono text-[13px] md:text-sm leading-[1.8] ${hasStyling ? "text-zinc-300" : "text-zinc-800"} antialiased`}>
              <code>{snippet.code}</code>
            </pre>
          </div>
        </div>

        {hasStyling && (
          <div className="p-5 bg-[#0c0c0e] border-t border-zinc-800/50 flex items-center justify-center text-[10px] font-bold text-zinc-600 uppercase tracking-[0.2em]">
            Shared via <a href="/" className="ml-2 text-white hover:text-blue-400 transition-colors">Snippet Master</a>
          </div>
        )}
      </div>
    </div>
  )
}

