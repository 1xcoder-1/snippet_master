"use client"

import { Button } from "@/components/ui/button"
import { Plus, Menu, LogOut } from "lucide-react"
import { signOut } from "next-auth/react"
import { KeyboardShortcutsDialog } from "./keyboard-shortcuts-dialog"
import { ExportImportDialog } from "./export-import-dialog"
import { SheetTrigger } from "@/components/ui/sheet"

interface HeaderProps {
  onNewSnippet: () => void
  onExportJSON: () => string
  onImportJSON: (json: string) => Promise<{ success: boolean; count: number; error?: string }>
  onExportGist: () => { description: string; public: boolean; files: Record<string, { content: string }> }
  selectedCount: number
}

function Logo() {
  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 34 34"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0 hidden sm:block"
      aria-label="Snippet Manager logo"
    >
      {/* Rounded square background */}
      <rect width="34" height="34" rx="9" className="fill-foreground" />

      {/* Top-left dot  terminal traffic light feel */}
      <circle cx="8" cy="8.5" r="2" className="fill-background" opacity="0.35" />

      {/* Prompt chevron > */}
      <path
        d="M9 17.5L13.5 21L9 24.5"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="dark:stroke-background stroke-primary-foreground"
        opacity="0.9"
      />

      {/* Cursor block  blinking via CSS animation */}
      <rect
        x="16"
        y="18"
        width="10"
        height="2.5"
        rx="1"
        className="fill-background logo-cursor"
        opacity="0.75"
      />

      {/* Subtle second line below cursor */}
      <rect
        x="16"
        y="22.5"
        width="6"
        height="2"
        rx="1"
        className="fill-background"
        opacity="0.25"
      />

      <style>{`
        .logo-cursor {
          animation: logoBlink 1.1s step-start infinite;
        }
        @keyframes logoBlink {
          0%, 100% { opacity: 0.75; }
          50% { opacity: 0; }
        }
      `}</style>
    </svg>
  )
}

export function Header({
  onNewSnippet,
  onExportJSON,
  onImportJSON,
  onExportGist,
  selectedCount,
}: HeaderProps) {
  return (
    <header className="border-b border-border bg-background/80 backdrop-blur-sm sticky top-0 z-10 shrink-0">
      <div className="flex items-center justify-between px-4 sm:px-6 py-2.5">
        <div className="flex items-center gap-2 sm:gap-3">
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="sm:hidden -ml-2 text-foreground">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Open menu</span>
            </Button>
          </SheetTrigger>
          <Logo />
          <div className="hidden sm:block">
            <h1 className="text-lg font-bold leading-tight">Snippet Master</h1>
            <p className="text-xs text-muted-foreground">Developer&apos;s Code Library</p>
          </div>
          <h1 className="text-lg font-bold sm:hidden">Snippets</h1>
        </div>

        <div className="flex items-center gap-1 sm:gap-2">
          <KeyboardShortcutsDialog />
          <ExportImportDialog
            onExportJSON={onExportJSON}
            onImportJSON={onImportJSON}
            onExportGist={onExportGist}
            selectedCount={selectedCount}
          />
          <Button onClick={onNewSnippet} size="sm" variant="secondary" className="gap-1 sm:gap-2">
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">New Snippet</span>
            <span className="sm:hidden">New</span>
          </Button>
          <Button onClick={() => signOut({ callbackUrl: '/' })} size="icon" variant="ghost" className="text-muted-foreground hover:text-foreground hover:bg-muted" title="Logout">
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>
  )
}
