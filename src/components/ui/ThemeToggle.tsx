'use client'

import { useId } from 'react'

import { useTheme } from '../../lib/theme'

export function ThemeToggle() {
  const { resolvedTheme, toggleTheme, mounted } = useTheme()
  const labelId = useId()
  const isCabinet = resolvedTheme === 'dark'

  if (!mounted) {
    return (
      <div
        className="theme-control theme-control--pending"
        role="switch"
        aria-checked={false}
        aria-busy="true"
        aria-labelledby={labelId}
        aria-disabled="true"
      >
        <span id={labelId} className="theme-control__legend">
          Color mode
        </span>
        <span className="theme-control__track" aria-hidden>
          <span className="theme-control__thumb" />
        </span>
      </div>
    )
  }

  return (
    <button
      type="button"
      role="switch"
      className="theme-control"
      aria-checked={isCabinet}
      aria-labelledby={labelId}
      onClick={toggleTheme}
    >
      <span id={labelId} className="theme-control__legend">
        Color mode: {isCabinet ? 'Cabinet (dark)' : 'Plate (light)'}
      </span>
      <span className="theme-control__labels" aria-hidden>
        <span className={isCabinet ? 'theme-control__mode' : 'theme-control__mode theme-control__mode--on'}>
          Plate
        </span>
        <span className="theme-control__track">
          <span
            className="theme-control__thumb"
            data-state={isCabinet ? 'cabinet' : 'plate'}
          />
        </span>
        <span className={isCabinet ? 'theme-control__mode theme-control__mode--on' : 'theme-control__mode'}>
          Cabinet
        </span>
      </span>
    </button>
  )
}