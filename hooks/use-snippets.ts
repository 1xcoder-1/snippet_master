"use client"

import { useState, useEffect, useCallback } from "react"
import type { Snippet, SnippetFilters } from "@/lib/types"
import { filterSnippets, getAllTags, getAllCategories } from "@/lib/search"
import { useSession } from "next-auth/react"
import { toast } from "sonner"

export function useSnippets() {
  const [snippets, setSnippets] = useState<Snippet[]>([])
  const [filters, setFilters] = useState<SnippetFilters>({})
  const [isLoaded, setIsLoaded] = useState(false)
  const { data: session } = useSession()

  const fetchSnippets = useCallback(async () => {
    if (!session) return
    try {
      const res = await fetch("/api/snippets")
      if (res.ok) {
        const data = await res.json()
        setSnippets(data)
      }
    } catch (e) {
      console.error(e)
    } finally {
      setIsLoaded(true)
    }
  }, [session])

  useEffect(() => {
    if (session) {
      fetchSnippets()
    } else {
      setSnippets([])
    }
  }, [session, fetchSnippets])

  const filteredSnippets = filterSnippets(snippets, filters)
  const allTags = getAllTags(snippets)
  const allCategories = getAllCategories(snippets)

  const createSnippet = useCallback(
    async (data: Omit<Snippet, "id" | "createdAt" | "updatedAt" | "versions">) => {
      try {
        const res = await fetch("/api/snippets", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        })
        if (res.ok) {
          const created = await res.json()
          setSnippets((prev) => [...prev, created])
          return created
        }
      } catch (e) {
        console.error(e)
      }
      return null
    },
    []
  )

  const updateSnippet = useCallback(async (id: string, updates: Partial<Snippet>, saveVersion = true) => {
    try {
      const res = await fetch(`/api/snippets/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      })
      if (res.ok) {
        const updated = await res.json()
        setSnippets((prev) => prev.map((s) => (s.id === id ? updated : s)))
        return updated
      }
    } catch (e) {
      console.error(e)
    }
    return null
  }, [])

  const deleteSnippet = useCallback(async (id: string) => {
    try {
      const res = await fetch(`/api/snippets/${id}`, {
        method: "DELETE",
      })
      if (res.ok) {
        setSnippets((prev) => prev.filter((s) => s.id !== id))
        return true
      }
    } catch (e) {
      console.error(e)
    }
    return false
  }, [])

  const duplicateSnippet = useCallback(async (id: string) => {
    const original = snippets.find((s) => s.id === id)
    if (!original) return null
    
    return await createSnippet({
      title: `${original.title} (copy)`,
      description: original.description,
      code: original.code,
      language: original.language,
      tags: [...original.tags],
      category: original.category,
    })
  }, [snippets, createSnippet])

  const exportJSON = useCallback((selectedIds?: string[]) => {
    const toExport = selectedIds && selectedIds.length > 0 ? snippets.filter((s) => selectedIds.includes(s.id)) : snippets
    return JSON.stringify(toExport, null, 2)
  }, [snippets])

  const importJSON = useCallback(async (json: string) => {
    try {
      const parsed = JSON.parse(json)
      const items = Array.isArray(parsed) ? parsed : [parsed]
      let count = 0
      for (const s of items) {
        await createSnippet(s)
        count++
      }
      return { success: true, count }
    } catch (e: any) {
      return { success: false, count: 0, error: e.message }
    }
  }, [createSnippet])

  const exportGist = useCallback((selectedIds?: string[]) => {
    const toExport = selectedIds && selectedIds.length > 0 ? snippets.filter((s) => selectedIds.includes(s.id)) : snippets
    const files: Record<string, { content: string }> = {}
    toExport.forEach((s) => {
      files[`${s.title.replace(/\s+/g, "_")}.${s.language === "javascript" ? "js" : s.language === "typescript" ? "ts" : "txt"}`] = { content: s.code || "// empty" }
    })
    return { description: "Snippets Export", public: false, files }
  }, [snippets])

  return {
    snippets: filteredSnippets,
    allSnippets: snippets,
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
  }
}
