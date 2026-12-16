import { useState, type ReactNode } from 'react'

export function StartOpenDetails({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(true)
  return (
    <details open={open} onToggle={(event) => setOpen(event.currentTarget.open)}>
      {children}
    </details>
  )
}
