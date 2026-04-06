"use client"

import type { Snippet } from "@/lib/types"
import { LANGUAGE_NAMES } from "@/lib/editor-languages"
import { CodeEditor } from "./code-editor"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Calendar, Edit, Trash2, Copy } from "lucide-react"

interface SnippetViewerProps {
  snippet: Snippet | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onEdit: () => void
  onDelete: () => void
  onDuplicate: () => void
  theme?: "dark" | "light"
}

export function SnippetViewer({
  snippet,
  open,
  onOpenChange,
  onEdit,
  onDelete,
  onDuplicate,
  theme = "dark",
}: SnippetViewerProps) {
  if (!snippet) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-full max-w-4xl max-h-dvh sm:max-h-[90vh] overflow-y-auto sm:rounded-2xl rounded-none bg-white border-zinc-200 text-zinc-900 p-0 shadow-2xl">
        <div className="p-6 sm:p-10">
          <DialogHeader className="mb-8">
            <div className="flex items-start justify-between gap-6 flex-wrap sm:flex-nowrap">
              <div className="flex-1 min-w-0 space-y-2">
                <DialogTitle className="text-3xl font-bold tracking-tight text-black">{snippet.title}</DialogTitle>
                {snippet.description && (
                  <DialogDescription className="text-zinc-500 text-sm leading-relaxed max-w-2xl">{snippet.description}</DialogDescription>
                )}
              </div>
              <div className="flex items-center gap-2 shrink-0 bg-zinc-50 p-1.5 rounded-xl border border-zinc-200">
                <Button size="sm" variant="ghost" onClick={onDuplicate} className="h-9 hover:bg-zinc-100 text-zinc-700">
                  <Copy className="h-4 w-4 mr-2" />
                  <span>Duplicate</span>
                </Button>
                <Button size="sm" variant="ghost" onClick={onEdit} className="h-9 hover:bg-zinc-100 text-zinc-700">
                  <Edit className="h-4 w-4 mr-2" />
                  <span>Edit</span>
                </Button>
                <Button size="sm" variant="ghost" onClick={onDelete} className="h-9 hover:text-red-500 hover:bg-red-50 text-zinc-700">
                  <Trash2 className="h-4 w-4 mr-2" />
                  <span>Delete</span>
                </Button>
              </div>
            </div>
          </DialogHeader>

        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline">{LANGUAGE_NAMES[snippet.language]}</Badge>
            {snippet.category && <Badge variant="secondary">{snippet.category}</Badge>}
            {snippet.tags && snippet.tags.map((tag) => (
              <Badge key={tag} variant="outline">{tag}</Badge>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              Created {new Date(snippet.createdAt).toLocaleString()}
            </div>
            <div>Updated {new Date(snippet.updatedAt).toLocaleString()}</div>
            {snippet.versions && snippet.versions.length > 0 && (
              <div>{snippet.versions.length} version{snippet.versions.length !== 1 ? "s" : ""}</div>
            )}
          </div>

          <CodeEditor
            value={snippet.code}
            onChange={() => {}}
            language={snippet.language}
            readOnly
            minHeight="400px"
            theme={theme}
          />
        </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
