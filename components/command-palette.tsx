"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Command } from "cmdk"
import { Search, FileCode, Plus, LogOut, Settings, Keyboard, Copy, History, Tag, Folder } from "lucide-react"
import type { Snippet } from "@/lib/types"
import { LANGUAGE_NAMES } from "@/lib/editor-languages"
import { cn } from "@/lib/utils"

interface CommandPaletteProps {
  snippets: Snippet[]
  onView: (snippet: Snippet) => void
  onNew: () => void
  onLogout: () => void
}

export function CommandPalette({ snippets, onView, onNew, onLogout }: CommandPaletteProps) {
  const [open, setOpen] = React.useState(false)

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((open) => !open)
      }
    }

    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  const runCommand = React.useCallback((command: () => void) => {
    setOpen(false)
    command()
  }, [])

  return (
    <Command.Dialog
      open={open}
      onOpenChange={setOpen}
      label="Global Command Palette"
      className="fixed inset-0 z-100 flex items-start justify-center pt-[15vh] p-4 bg-zinc-950/20 backdrop-blur-sm"
    >
      <div className="w-full max-w-[640px] bg-white border border-zinc-200 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center border-b border-zinc-100 px-4 h-14">
          <Search className="mr-3 h-4 w-4 shrink-0 text-zinc-400" />
          <Command.Input
            placeholder="Search snippets, actions, or filters..."
            className="flex h-11 w-full bg-transparent py-3 text-sm outline-none placeholder:text-zinc-400 disabled:cursor-not-allowed disabled:opacity-50 text-zinc-900"
          />
          <div className="flex items-center gap-1.5 px-1.5 py-0.5 rounded-md border border-zinc-100 bg-zinc-50 text-[10px] font-medium text-zinc-400">
            <span className="text-[12px]">ESC</span>
          </div>
        </div>

        <Command.List className="max-h-[400px] overflow-y-auto p-2 overflow-x-hidden scrollbar-thin scrollbar-thumb-zinc-200 scrollbar-track-transparent">
          <Command.Empty className="py-12 text-center">
            <div className="flex flex-col items-center justify-center space-y-3">
              <div className="p-3 bg-zinc-50 rounded-full">
                <Search className="h-6 w-6 text-zinc-300" />
              </div>
              <p className="text-sm text-zinc-500">No results found for this search.</p>
            </div>
          </Command.Empty>

          <Command.Group heading={<span className="px-2 mb-2 text-[11px] font-bold text-zinc-400 uppercase tracking-widest">Snippets</span>}>
            {snippets.map((snippet) => (
              <Command.Item
                key={snippet.id}
                onSelect={() => runCommand(() => onView(snippet))}
                className="group flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-default select-none outline-none aria-selected:bg-zinc-50 aria-selected:text-zinc-900 text-zinc-600 transition-colors"
                value={snippet.title}
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-50 border border-zinc-100 group-aria-selected:bg-white group-aria-selected:border-zinc-200 transition-colors">
                  <FileCode className="h-4 w-4 text-zinc-400 group-aria-selected:text-blue-500" />
                </div>
                <div className="flex flex-col flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm truncate text-zinc-900">{snippet.title}</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-zinc-100 text-zinc-500 font-mono uppercase tracking-wider">{LANGUAGE_NAMES[snippet.language]}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    {snippet.category && (
                      <div className="flex items-center gap-1 text-[11px] text-zinc-400">
                        <Folder className="h-3 w-3" />
                        {snippet.category}
                      </div>
                    )}
                    {snippet.tags.length > 0 && (
                      <div className="flex items-center gap-1 text-[11px] text-zinc-400">
                        <Tag className="h-3 w-3" />
                        {snippet.tags[0]}
                        {snippet.tags.length > 1 && `+${snippet.tags.length - 1}`}
                      </div>
                    )}
                  </div>
                </div>
                <div className="hidden group-aria-selected:flex items-center gap-1.5 text-[10px] font-medium text-zinc-400">
                  <span>Enter</span>
                </div>
              </Command.Item>
            ))}
          </Command.Group>

          <Command.Separator className="h-px bg-zinc-100 my-2 mx-2" />

          <Command.Group heading={<span className="px-2 mb-2 text-[11px] font-bold text-zinc-400 uppercase tracking-widest">Quick Actions</span>}>
            <Command.Item
              onSelect={() => runCommand(onNew)}
              className="group flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-default select-none outline-none aria-selected:bg-blue-50 aria-selected:text-blue-700 text-zinc-600 transition-colors"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-50 border border-zinc-100 group-aria-selected:bg-blue-100 group-aria-selected:border-blue-200 transition-colors">
                <Plus className="h-4 w-4 text-zinc-400 group-aria-selected:text-blue-600" />
              </div>
              <span className="font-medium text-sm">Create New Snippet</span>
              <div className="ml-auto flex items-center gap-1 text-[10px] text-zinc-400">
                <span className="px-1 py-0.5 rounded border border-zinc-200 bg-white">N</span>
              </div>
            </Command.Item>
            
            <Command.Item
              onSelect={() => runCommand(onLogout)}
              className="group flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-default select-none outline-none aria-selected:bg-red-50 aria-selected:text-red-700 text-zinc-600 transition-colors"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-50 border border-zinc-100 group-aria-selected:bg-red-100 group-aria-selected:border-red-200 transition-colors">
                <LogOut className="h-4 w-4 text-zinc-400 group-aria-selected:text-red-600" />
              </div>
              <span className="font-medium text-sm">Sign Out</span>
            </Command.Item>
          </Command.Group>
        </Command.List>

        <div className="flex items-center justify-between border-t border-zinc-100 px-4 h-10 bg-zinc-50/50 text-[10px] text-zinc-400">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1"><kbd className="px-1 rounded bg-zinc-100 border border-zinc-200">↑↓</kbd> Navigate</span>
            <span className="flex items-center gap-1"><kbd className="px-1 rounded bg-zinc-100 border border-zinc-200">↵</kbd> Select</span>
          </div>
          <div>
            <span className="flex items-center gap-1 tracking-tight">Snippet Master v1.1</span>
          </div>
        </div>
      </div>
    </Command.Dialog>
  )
}
