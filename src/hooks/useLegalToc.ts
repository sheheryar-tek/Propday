import { useLocation } from 'react-router-dom'
import { useIsoLayoutEffect } from './useIsoLayoutEffect'

export function useLegalToc() {
  const { pathname } = useLocation()
  useIsoLayoutEffect(() => {
    const links = [...document.querySelectorAll<HTMLAnchorElement>('.toc a')]
    if (!links.length || !('IntersectionObserver' in window)) return
    const map = new Map(links.map((link) => [link.getAttribute('href')?.slice(1), link]))
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        links.forEach((link) => link.classList.remove('on'))
        const match = map.get(entry.target.id)
        if (match) match.classList.add('on')
      }
    }, { rootMargin: '-90px 0px -70% 0px' })
    document.querySelectorAll('.body section[id]').forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [pathname])
}
