'use client'

import { ThemeProvider, useTheme } from 'next-themes'
import { ChevronDown, Monitor, Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'

export function ThemeProviderRoot({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="data-theme"
      defaultTheme="system"
      storageKey="tp-theme"
      disableTransitionOnChange
    >
      {children}
    </ThemeProvider>
  )
}

export function ThemePicker() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const preference = mounted ? theme : 'system'
  const Icon =
    preference === 'light' ? Sun : preference === 'dark' ? Moon : Monitor
  return (
    <label className="theme-picker" title="Choose theme">
      <Icon size={18} aria-hidden />
      <ChevronDown size={13} aria-hidden />
      <select
        aria-label="Color theme"
        value={preference}
        onChange={(e) => setTheme(e.target.value)}
      >
        <option value="system">System</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
    </label>
  )
}
