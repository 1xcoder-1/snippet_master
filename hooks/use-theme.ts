"use client"

import { useEffect } from "react"

export function useTheme() {
  useEffect(() => {
    document.documentElement.classList.remove("dark")
  }, [])

  return { theme: "light" as const, toggleTheme: () => {} }
}
