import { useLocation } from 'react-router-dom'
import { useIsoLayoutEffect } from './useIsoLayoutEffect'

export function useHashScroll() {
  const { hash, pathname } = useLocation()
  useIsoLayoutEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      const el = document.getElementById(id)
      if (el) el.scrollIntoView()
      return
    }
    window.scrollTo(0, 0)
  }, [hash, pathname])
}
