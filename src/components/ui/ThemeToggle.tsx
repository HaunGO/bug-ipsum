'use client'

import { useTheme } from '../../lib/theme'

export function ThemeToggle() {
  const { resolvedTheme, toggleTheme, mounted } = useTheme()
  const isCabinet = resolvedTheme === 'dark'

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isCabinet}
      aria-label="Cabinet (dark) mode"
      title={isCabinet ? 'Switch to plate (light)' : 'Switch to cabinet (dark)'}
      disabled={!mounted}
      onClick={toggleTheme}
      className="inline-flex size-10 items-center justify-center rounded-plate text-foreground transition-opacity hover:opacity-65"
    >
      <svg aria-hidden viewBox="0 0 24 24" className="size-[22px]" fill="currentColor">
        <path d="M11.3 10.2C9.6 6.4 5.6 3.6 3.2 4.4 1.4 5 1.8 8.4 3.3 10.6c.8 1.2 2 1.9 3.3 2.2-1.6.6-2.6 2.2-2.2 4 .5 2.2 2.8 3.2 4.4 2 1.3-1 2.1-2.8 2.5-4.6v-4Z" />
        <path d="M12.7 10.2c1.7-3.8 5.7-6.6 8.1-5.8 1.8.6 1.4 4-.1 6.2-.8 1.2-2 1.9-3.3 2.2 1.6.6 2.6 2.2 2.2 4-.5 2.2-2.8 3.2-4.4 2-1.3-1-2.1-2.8-2.5-4.6v-4Z" />
        <rect x="11.4" y="8" width="1.2" height="9" rx=".6" />
      </svg>
    </button>
  )
}
