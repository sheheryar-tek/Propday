import { useIsoLayoutEffect } from './useIsoLayoutEffect'

export function usePageScope(scope: 'pd-home' | 'pd-legal', darkTop = false, bodyId?: string) {
  useIsoLayoutEffect(() => {
    const root = document.documentElement
    const body = document.body
    root.classList.remove('pd-home', 'pd-legal')
    body.classList.remove('pd-home', 'pd-legal')
    root.classList.add(scope)
    body.classList.add(scope)
    body.classList.toggle('dark-top', darkTop)
    if (bodyId) body.id = bodyId
    else body.removeAttribute('id')
  }, [scope, darkTop, bodyId])
}
