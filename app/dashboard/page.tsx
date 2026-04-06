"use client"

import { useState, useRef, useCallback, useEffect } from "react"
import type { Snippet } from "@/lib/types"
import { useSnippets } from "@/hooks/use-snippets"
import { useTheme } from "@/hooks/use-theme"
import { useKeyboardShortcuts } from "@/hooks/use-keyboard-shortcuts"
import { useSession, signOut } from "next-auth/react"
import { getSnippetCounts } from "@/lib/snippet-stats"
import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { SearchBar } from "@/components/search-bar"
import { SnippetList } from "@/components/snippet-list"
import { SnippetForm } from "@/components/snippet-form"
import { SnippetViewer } from "@/components/snippet-viewer"
import { CommandPalette } from "@/components/command-palette"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import * as VisuallyHidden from "@radix-ui/react-visually-hidden"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Code2 } from "lucide-react"
import { Sheet } from "@/components/ui/sheet"
import { toast } from "sonner"

export default function HomePage() {
  const { data: session, status } = useSession({ required: true, onUnauthenticated() {
    window.location.href = '/login'
  }})
  const { theme, toggleTheme } = useTheme()

  const {
    snippets,
    allSnippets,
    filters,
    setFilters,
    allTags,
    allCategories,
    createSnippet,
    updateSnippet,
    deleteSnippet,
    duplicateSnippet,
    exportJSON,
    importJSON,
    exportGist,
    isLoaded,
  } = useSnippets()

  const [formOpen, setFormOpen] = useState(false)
  const [editingSnippet, setEditingSnippet] = useState<Snippet | null>(null)
  const [viewingSnippet, setViewingSnippet] = useState<Snippet | null>(null)
  const [deletingSnippetId, setDeletingSnippetId] = useState<string | null>(null)
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())
  const searchInputRef = useRef<HTMLInputElement | null>(null)

  // Sync state when snippets list changes (e.g. after update)
  useEffect(() => {
    if (editingSnippet) {
      const updated = allSnippets.find(s => s.id === editingSnippet.id)
      if (updated) setEditingSnippet(updated)
    }
    if (viewingSnippet) {
      const updated = allSnippets.find(s => s.id === viewingSnippet.id)
      if (updated) setViewingSnippet(updated)
    }
  }, [allSnippets])

  const snippetCounts = getSnippetCounts(allSnippets)

  const hasFilters =
    !!filters.search ||
    !!filters.language ||
    !!filters.category ||
    !!(filters.tags && filters.tags.length > 0)

  const handleNewSnippet = useCallback(() => {
    setEditingSnippet(null)
    setFormOpen(true)
  }, [])

  const handleEditSnippet = useCallback((snippet: Snippet) => {
    setEditingSnippet(snippet)
    setViewingSnippet(null)
    setFormOpen(true)
  }, [])

  const handleSaveSnippet = useCallback(
    (data: Omit<Snippet, "id" | "createdAt" | "updatedAt" | "versions">) => {
      if (editingSnippet) {
        updateSnippet(editingSnippet.id, data)
      } else {
        createSnippet(data)
      }
      setFormOpen(false)
      setEditingSnippet(null)
    },
    [editingSnippet, updateSnippet, createSnippet]
  )

  const handleDeleteSnippet = useCallback(
    (id: string) => {
      deleteSnippet(id)
      setDeletingSnippetId(null)
      setViewingSnippet(null)
    },
    [deleteSnippet]
  )

  const handleDuplicateSnippet = useCallback(
    (id: string) => {
      duplicateSnippet(id)
      setViewingSnippet(null)
    },
    [duplicateSnippet]
  )


  const handleInitiateDelete = useCallback((id: string) => {
    setViewingSnippet(null) // Hard close viewer
    setDeletingSnippetId(id)
  }, [])

  const handleSelectSnippet = useCallback((id: string, selected: boolean) => {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (selected) next.add(id)
      else next.delete(id)
      return next
    })
  }, [])

  const handleExportJSON = useCallback(() => exportJSON(Array.from(selectedIds)), [exportJSON, selectedIds])
  const handleExportGist = useCallback(() => exportGist(Array.from(selectedIds)), [exportGist, selectedIds])

  useKeyboardShortcuts([
    {
      key: "n",
      ctrl: true,
      description: "Create new snippet",
      handler: handleNewSnippet,
    },
    {
      key: "/",
      description: "Focus search",
      handler: () => searchInputRef.current?.focus(),
    },
    {
      key: "Escape",
      description: "Close dialogs",
      handler: () => {
        setFormOpen(false)
        setViewingSnippet(null)
        setDeletingSnippetId(null)
      },
    },
  ])

  if (!isLoaded || status === "loading") {
    return (
      <div className="h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-3">
          <div className="h-10 w-10 rounded-xl bg-muted flex items-center justify-center mx-auto animate-pulse">
            <Code2 className="h-5 w-5 text-muted-foreground" />
          </div>
          <p className="text-sm text-muted-foreground">Loading your workspace...</p>
        </div>
      </div>
    )
  }

  return (
    <Sheet>
      <div className="h-screen flex flex-col overflow-hidden">
        <Header
        onNewSnippet={handleNewSnippet}
        onExportJSON={handleExportJSON}
        onImportJSON={importJSON}
        onExportGist={handleExportGist}
        selectedCount={selectedIds.size}
      />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          allTags={allTags}
          allCategories={allCategories}
          filters={filters}
          onFiltersChange={setFilters}
          snippetCounts={snippetCounts}
        />

        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto p-4 sm:p-6 pb-20 sm:pb-6 space-y-5">
            <SearchBar
              filters={filters}
              onFiltersChange={setFilters}
              allTags={allTags}
              allCategories={allCategories}
              searchInputRef={searchInputRef}
            />

            <p className="text-xs text-muted-foreground">
              {snippets.length} snippet{snippets.length !== 1 ? "s" : ""}
              {hasFilters ? " matching filters" : ""}
            </p>

            <SnippetList
              snippets={snippets}
              onEdit={handleEditSnippet}
              onDelete={handleInitiateDelete}
              onDuplicate={handleDuplicateSnippet}
              onView={(snippet) => setViewingSnippet(snippet)}
              hasFilters={hasFilters}
              selectedIds={Array.from(selectedIds)}
              onSelect={handleSelectSnippet}
            />
          </div>

        </main>
      </div>

      <CommandPalette 
        snippets={allSnippets}
        onView={(s) => setViewingSnippet(s)}
        onNew={handleNewSnippet}
        onLogout={() => signOut({ callbackUrl: '/' })}
      />

      <Dialog open={formOpen} onOpenChange={setFormOpen}>
        <DialogContent className="w-full max-w-4xl max-h-dvh sm:max-h-[92vh] overflow-y-auto sm:rounded-2xl rounded-none bg-white text-zinc-900 border-zinc-200">
          <VisuallyHidden.Root>
            <DialogTitle>{editingSnippet ? "Edit Snippet" : "New Snippet"}</DialogTitle>
          </VisuallyHidden.Root>
          <SnippetForm
            snippet={editingSnippet ?? undefined}
            onSave={handleSaveSnippet}
            onCancel={() => { setFormOpen(false); setEditingSnippet(null) }}
            theme={theme}
            allCategories={allCategories}
          />
        </DialogContent>
      </Dialog>

      <SnippetViewer
        snippet={viewingSnippet}
        open={!!viewingSnippet}
        onOpenChange={(open) => { if (!open) setViewingSnippet(null) }}
        onEdit={() => viewingSnippet && handleEditSnippet(viewingSnippet)}
        onDelete={() => viewingSnippet && setDeletingSnippetId(viewingSnippet.id)}
        onDuplicate={() => viewingSnippet && handleDuplicateSnippet(viewingSnippet.id)}
        theme={theme}
      />

      <AlertDialog open={!!deletingSnippetId} onOpenChange={(open) => { if (!open) setDeletingSnippetId(null) }}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Snippet</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete the snippet and all its version history. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deletingSnippetId && handleDeleteSnippet(deletingSnippetId)}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      </div>
    </Sheet>
  )
}
