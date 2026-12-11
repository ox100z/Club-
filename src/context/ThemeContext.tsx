import { createContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'

interface ThemeCtx {
  dark: boolean
  toggle: () => void
}

const ThemeContext = createContext<ThemeCtx>({ dark: false, toggle: () => {} })

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    if (dark) root.classList.add('dark')
    else root.classList.remove('dark')
  }, [dark])

  return (
    <ThemeContext.Provider
      value={{ dark, toggle: () => setDark((d) => !d) }}
    >
      {children}
    </ThemeContext.Provider>
  )
}

export { ThemeContext }
