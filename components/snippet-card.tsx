"use client"

import type { Snippet } from "@/lib/types"
import { LANGUAGE_NAMES } from "@/lib/editor-languages"
import { Button } from "@/components/ui/button"
import { Edit, Trash2, Copy, Check } from "lucide-react"
import { cn } from "@/lib/utils"
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism'
import { toast } from "sonner"
import { useState } from "react"
import { Checkbox } from "@/components/ui/checkbox"

interface SnippetCardProps {
  snippet: Snippet
  onEdit: () => void
  onDelete: () => void
  onDuplicate: () => void
  onClick: () => void
  isSelected?: boolean
  onSelect?: (selected: boolean) => void
}

export function SnippetCard({ snippet, onEdit, onDelete, onDuplicate, onClick, isSelected, onSelect }: SnippetCardProps) {
  const [copied, setCopied] = useState(false)

  const handleCopyCode = async (e: React.MouseEvent) => {
    e.stopPropagation()
    e.preventDefault()
    await navigator.clipboard.writeText(snippet.code)
    setCopied(true)
    toast.success("Code copied to clipboard!")
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div
      onClick={(e) => {
        if (e.defaultPrevented) return
        onClick()
      }}
      className={cn(
        "group relative flex flex-col gap-3 p-4 rounded-xl border bg-card transition-all cursor-pointer",
        isSelected ? "border-primary ring-1 ring-primary shadow-sm" : "border-border hover:border-foreground/20 hover:shadow-md"
      )}
    >
      {/* Selection Checkbox */}
      {onSelect && (
        <div
          className="absolute top-3 left-3 z-10"
          onClick={(e) => { e.stopPropagation(); e.preventDefault(); }}
        >
          <Checkbox
            checked={isSelected}
            onCheckedChange={(checked) => onSelect(checked === true)}
            className="w-5 h-5 border-muted-foreground/30 data-[state=checked]:border-primary"
          />
        </div>
      )}

      {/* Action buttons */}
      <div
        className="absolute top-3 right-3 flex items-center gap-0.5 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity z-10"
        onClick={(e) => { e.stopPropagation(); e.preventDefault(); }}
      >
        <Button
          size="icon"
          variant="ghost"
          className="h-6 w-6"
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); onDuplicate(); }}
          title="Duplicate"
        >
          <Copy className="h-3 w-3" />
        </Button>
        <Button
          size="icon"
          variant="ghost"
          className="h-6 w-6"
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); onEdit(); }}
          title="Edit"
        >
          <Edit className="h-3 w-3" />
        </Button>
        <Button
          size="icon"
          variant="ghost"
          className="h-6 w-6 hover:text-destructive"
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); onDelete(); }}
          title="Delete"
        >
          <Trash2 className="h-3 w-3" />
        </Button>
      </div>

      {/* Top: language */}
      <div className={cn("flex items-center gap-2", onSelect && "ml-8")}>
        <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground font-medium">
          <span className="h-1.5 w-1.5 rounded-full bg-foreground/40 shrink-0" />
          {LANGUAGE_NAMES[snippet.language]}
        </span>
      </div>

      {/* Title + description */}
      <div className="space-y-1.5 pr-16">
        <p className="text-sm font-semibold leading-snug line-clamp-1">{snippet.title}</p>
        {snippet.description && (
          <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">{snippet.description}</p>
        )}
      </div>

      {/* Code Preview */}
      <div className="relative rounded-md overflow-hidden bg-[#1E1E1E] border border-border/40 mt-1 max-h-[140px]">
        {/* Faded bottom gradient to indicate more code */}
        <div className="absolute inset-x-0 bottom-0 h-10 bg-linear-to-t from-[#1E1E1E] to-transparent pointer-events-none" />

        {/* Copy Button */}
        <Button
          size="icon"
          variant="ghost"
          className="absolute top-2 right-2 h-6 w-6 z-10 bg-white/10 hover:bg-white/20 text-white/70 hover:text-white transition-colors"
          onClick={handleCopyCode}
          title="Copy Code"
        >
          {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
        </Button>
        <div className="absolute top-2.5 left-3 z-10 flex gap-1.5 items-center">
          <div className="w-2 h-2 rounded-full bg-zinc-600/50" />
          <div className="w-2 h-2 rounded-full bg-zinc-600/50" />
          <div className="w-2 h-2 rounded-full bg-zinc-600/50" />
        </div>

        <SyntaxHighlighter
          language={snippet.language.toLowerCase() || 'javascript'}
          style={vscDarkPlus}
          customStyle={{
            margin: 0,
            padding: '28px 12px 12px 12px',
            fontSize: '11px',
            lineHeight: '1.5',
            background: 'transparent',
            whiteSpace: 'pre-wrap',
            wordBreak: 'break-all',
          }}
          codeTagProps={{ style: { fontFamily: 'var(--font-mono)' } }}
        >
          {snippet.code.split('\n').slice(0, 10).join('\n')}
        </SyntaxHighlighter>
      </div>

      {/* Tags */}
      {((snippet.tags && snippet.tags.length > 0) || snippet.category) && (
        <div className="flex flex-wrap gap-1">
          {snippet.category && (
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground">
              {snippet.category}
            </span>
          )}
          {snippet.tags && snippet.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="text-[10px] px-1.5 py-0.5 rounded bg-muted/60 text-muted-foreground">
              #{tag}
            </span>
          ))}
          {snippet.tags && snippet.tags.length > 3 && (
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-muted/60 text-muted-foreground">
              +{snippet.tags.length - 3}
            </span>
          )}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center gap-3 text-[11px] font-medium text-foreground/70 pt-2 border-t border-border/50 mt-auto">
        <span>{new Date(snippet.updatedAt).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}</span>
        {snippet.versions && snippet.versions.length > 0 && (
          <span className="ml-auto">{snippet.versions.length} version{snippet.versions.length !== 1 ? "s" : ""}</span>
        )}
      </div>
    </div>
  )
}
