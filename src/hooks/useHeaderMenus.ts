import { type RefObject } from 'react'
import { useIsoLayoutEffect } from './useIsoLayoutEffect'

export function useHeaderMenus(rootRef: RefObject<HTMLElement | null>, closeOnLink: boolean) {
  useIsoLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return
    const menus = [...root.querySelectorAll('details.dd, details.mnav')] as HTMLDetailsElement[]
    const onClick = (event: MouseEvent) => {
      menus.forEach((menu) => {
        if (!menu.contains(event.target as Node)) menu.open = false
      })
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') menus.forEach((menu) => { menu.open = false })
    }
    document.addEventListener('click', onClick)
    document.addEventListener('keydown', onKey)
    const cleanups: Array<() => void> = []
    if (closeOnLink) {
      menus.forEach((menu) => {
        menu.querySelectorAll('.menu a').forEach((link) => {
          const close = () => { menu.open = false }
          link.addEventListener('click', close)
          cleanups.push(() => link.removeEventListener('click', close))
        })
      })
    }
    return () => {
      document.removeEventListener('click', onClick)
      document.removeEventListener('keydown', onKey)
      cleanups.forEach((fn) => fn())
    }
  }, [rootRef, closeOnLink])
}
