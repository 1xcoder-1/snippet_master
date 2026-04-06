"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Copy, Check } from "lucide-react"

export function CopyButton({ content }: { content: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Button 
      onClick={handleCopy} 
      variant="outline" 
      className="gap-2 bg-white text-zinc-700 hover:text-zinc-900 border-zinc-200 shadow-sm px-4 h-9 font-medium"
      aria-label="Copy to clipboard"
    >
      {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
      {copied ? "Copied!" : "Copy Snippet"}
    </Button>
  )
}
