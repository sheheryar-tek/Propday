import { useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { useIsoLayoutEffect } from './useIsoLayoutEffect'

const revealGroups = ['.hero .wrap>div:first-child', '.aud li', '.head', '.feat', '.spot .txt', '.spot .panel', '.duo>div', '.step', '.quote', '.sec-list', '.faq details', '.band', '.mission', '.story>div', '.idcard', '.caps a', '.ahero .wrap>div:first-child', '.cinfo', '.cform', '.mapcard', '.intro .wrap', '.fact', '.tl li', '.team>div']

function finalCount(el: HTMLElement) {
  const to = Number(el.dataset.count)
  const pre = el.dataset.pre || ''
  const suf = el.dataset.suf || ''
  return pre + to.toLocaleString('en-GB') + suf
}

export function useSiteEffects() {
  const { pathname, hash } = useLocation()
  const jrIndex = useRef(0)
  const jrTouched = useRef(false)
  const faqOpen = useRef<boolean[] | null>(null)
  const counted = useRef(new Set<string>())

  useIsoLayoutEffect(() => {
    const marketing = pathname === '/' || pathname === '/about' || pathname === '/contact'
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const cleanups: Array<() => void> = []
    const top = document.querySelector('.top')
    const prog = document.querySelector<HTMLElement>('.prog i')
    const totop = document.querySelector('.totop')

    const onScroll = () => {
      const y = window.scrollY
      const height = document.documentElement.scrollHeight - window.innerHeight
      if (top) top.classList.toggle('scrolled', y > 8)
      if (prog) prog.style.setProperty('--p', height > 0 ? (y / height).toFixed(4) : '0')
      if (totop) totop.classList.toggle('show', y > 700)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    cleanups.push(() => window.removeEventListener('scroll', onScroll))

    if (hash) {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (target) target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    } else if (marketing || ['/privacy-policy', '/terms-and-conditions', '/refund-policy', '/fair-usage-policy', '/cookie-policy'].includes(pathname)) {
      window.scrollTo(0, 0)
    }

    if (!marketing) return () => cleanups.forEach((fn) => fn())

    document.documentElement.classList.add('js')

    document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((link) => {
      const onClick = (event: Event) => {
        const id = link.getAttribute('href')?.slice(1)
        const target = id && document.getElementById(id)
        if (!target) return
        event.preventDefault()
        target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
        try { history.replaceState(null, '', `#${id}`) } catch { /* ignore */ }
      }
      link.addEventListener('click', onClick)
      cleanups.push(() => link.removeEventListener('click', onClick))
    })

    const spy = [...document.querySelectorAll<HTMLAnchorElement>('.nav a[data-spy]')]
    const spySections = spy.map((link) => document.getElementById(link.dataset.spy || '')).filter((section): section is HTMLElement => !!section)
    const runSpy = () => {
      const line = window.innerHeight * 0.35
      let current = ''
      for (const section of spySections) {
        const rect = section.getBoundingClientRect()
        if (rect.top <= line && rect.bottom > line) { current = section.id; break }
      }
      spy.forEach((link) => link.classList.toggle('on', link.dataset.spy === current))
    }
    if (spy.length) {
      window.addEventListener('scroll', runSpy, { passive: true })
      window.addEventListener('resize', runSpy)
      runSpy()
      cleanups.push(() => {
        window.removeEventListener('scroll', runSpy)
        window.removeEventListener('resize', runSpy)
      })
    }

    const count = (el: HTMLElement, key: string) => {
      if (reduce || counted.current.has(key)) {
        el.textContent = finalCount(el)
        counted.current.add(key)
        return
      }
      const to = Number(el.dataset.count)
      const pre = el.dataset.pre || ''
      const suf = el.dataset.suf || ''
      const started = performance.now()
      const step = (now: number) => {
        const progress = Math.max(0, Math.min(1, (now - started) / 1400))
        const eased = 1 - Math.pow(1 - progress, 3)
        el.textContent = pre + Math.round(to * eased).toLocaleString('en-GB') + suf
        if (progress < 1) requestAnimationFrame(step)
        else counted.current.add(key)
      }
      requestAnimationFrame(step)
    }

    const revealed: HTMLElement[] = []
    revealGroups.forEach((selector) => {
      document.querySelectorAll<HTMLElement>(selector).forEach((el, index) => {
        el.classList.add('rv')
        el.style.setProperty('--d', `${(index % 6) * 0.07}s`)
        const rect = el.getBoundingClientRect()
        if (rect.top < window.innerHeight * 0.94 && rect.bottom > 0) {
          el.classList.add('in')
          el.querySelectorAll<HTMLElement>('[data-count]').forEach((node, nodeIndex) => count(node, `${selector}:${index}:${nodeIndex}`))
        }
        revealed.push(el)
      })
    })
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const el = entry.target as HTMLElement
          el.classList.add('in')
          observer.unobserve(el)
          el.querySelectorAll<HTMLElement>('[data-count]').forEach((node, nodeIndex) => count(node, `io:${el.className}:${nodeIndex}`))
        })
      }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' })
      revealed.forEach((el) => { if (!el.classList.contains('in')) observer.observe(el) })
      cleanups.push(() => observer.disconnect())
    } else {
      revealed.forEach((el) => el.classList.add('in'))
    }

    document.querySelectorAll<HTMLElement>('.app [data-count]').forEach((el, index) => {
      window.setTimeout(() => count(el, `app:${index}`), 350)
    })

    document.querySelectorAll<HTMLElement>('.feat').forEach((card) => {
      const onMove = (event: PointerEvent) => {
        const rect = card.getBoundingClientRect()
        card.style.setProperty('--mx', `${event.clientX - rect.left}px`)
        card.style.setProperty('--my', `${event.clientY - rect.top}px`)
      }
      card.addEventListener('pointermove', onMove)
      cleanups.push(() => card.removeEventListener('pointermove', onMove))
    })

    const app = document.querySelector<HTMLElement>('.app.tilt')
    if (app && !reduce && window.matchMedia('(hover:hover)').matches) {
      const onMove = (event: PointerEvent) => {
        const rect = app.getBoundingClientRect()
        const x = (event.clientX - rect.left) / rect.width - 0.5
        const y = (event.clientY - rect.top) / rect.height - 0.5
        app.style.setProperty('--ry', `${(x * 7).toFixed(2)}deg`)
        app.style.setProperty('--rx', `${(-y * 6).toFixed(2)}deg`)
      }
      const onLeave = () => {
        app.style.setProperty('--ry', '0deg')
        app.style.setProperty('--rx', '0deg')
      }
      app.addEventListener('pointermove', onMove)
      app.addEventListener('pointerleave', onLeave)
      cleanups.push(() => {
        app.removeEventListener('pointermove', onMove)
        app.removeEventListener('pointerleave', onLeave)
      })
    }

    const faqs = [...document.querySelectorAll<HTMLDetailsElement>('.faq details')]
    if (faqs.length) {
      if (!faqOpen.current) faqOpen.current = faqs.map((item) => item.open)
      faqs.forEach((item, index) => { item.open = !!faqOpen.current?.[index] })
      const toggle = (item: HTMLDetailsElement, open: boolean, index: number) => {
        if (faqOpen.current) faqOpen.current[index] = open
        const panel = item.querySelector<HTMLElement>('.ans')
        if (reduce || !panel) { item.open = open; return }
        if (open) {
          item.open = true
          const height = panel.scrollHeight
          panel.style.height = '0px'
          requestAnimationFrame(() => { panel.style.height = `${height}px` })
          panel.addEventListener('transitionend', () => { panel.style.height = '' }, { once: true })
        } else {
          panel.style.height = `${panel.scrollHeight}px`
          requestAnimationFrame(() => { panel.style.height = '0px' })
          panel.addEventListener('transitionend', () => { item.open = false; panel.style.height = '' }, { once: true })
        }
      }
      faqs.forEach((item, index) => {
        const summary = item.querySelector('summary')
        if (!summary) return
        const onClick = (event: Event) => {
          event.preventDefault()
          const open = !item.open
          if (open) faqs.forEach((other, otherIndex) => { if (other !== item && other.open) toggle(other, false, otherIndex) })
          toggle(item, open, index)
        }
        summary.addEventListener('click', onClick)
        cleanups.push(() => summary.removeEventListener('click', onClick))
      })
    }

    const journey = document.querySelector<HTMLElement>('[data-jr]')
    if (journey) {
      const tabs = [...journey.querySelectorAll<HTMLElement>('.jrnode')]
      const panels = [...journey.querySelectorAll<HTMLElement>('.jrpanel')]
      let index = jrIndex.current
      let timer = 0
      let hover = false
      const set = (next: number, focus = false) => {
        index = (next + tabs.length) % tabs.length
        jrIndex.current = index
        journey.dataset.step = String(index)
        tabs.forEach((tab, tabIndex) => {
          const on = tabIndex === index
          tab.classList.toggle('on', on)
          tab.classList.toggle('done', tabIndex < index)
          tab.setAttribute('aria-selected', String(on))
          tab.tabIndex = on ? 0 : -1
        })
        panels.forEach((panel, panelIndex) => {
          const on = panelIndex === index
          panel.classList.toggle('on', on)
          panel.hidden = !on
        })
        if (focus) tabs[index]?.focus()
        window.clearTimeout(timer)
        if (reduce || hover || jrTouched.current) return
        journey.classList.remove('run')
        void journey.offsetWidth
        journey.classList.add('run')
        timer = window.setTimeout(() => set(index + 1), 6500)
      }
      tabs.forEach((tab, tabIndex) => {
        const onClick = () => { jrTouched.current = true; journey.classList.remove('run'); set(tabIndex) }
        const onKey = (event: KeyboardEvent) => {
          const delta = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 : event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? -1 : 0
          if (!delta) return
          event.preventDefault()
          jrTouched.current = true
          set(index + delta, true)
        }
        tab.addEventListener('click', onClick)
        tab.addEventListener('keydown', onKey)
        cleanups.push(() => {
          tab.removeEventListener('click', onClick)
          tab.removeEventListener('keydown', onKey)
        })
      })
      const onEnter = () => { hover = true; journey.classList.add('paused'); window.clearTimeout(timer) }
      const onLeave = () => { hover = false; journey.classList.remove('paused'); set(index) }
      journey.addEventListener('mouseenter', onEnter)
      journey.addEventListener('mouseleave', onLeave)
      cleanups.push(() => {
        journey.removeEventListener('mouseenter', onEnter)
        journey.removeEventListener('mouseleave', onLeave)
        window.clearTimeout(timer)
      })
      journey.querySelectorAll<HTMLButtonElement>('.jrnext').forEach((button) => {
        const onClick = () => { jrTouched.current = true; set(index + 1) }
        button.addEventListener('click', onClick)
        cleanups.push(() => button.removeEventListener('click', onClick))
      })
      journey.querySelectorAll<HTMLButtonElement>('.jrprev').forEach((button) => {
        const onClick = () => { jrTouched.current = true; set(index - 1) }
        button.addEventListener('click', onClick)
        cleanups.push(() => button.removeEventListener('click', onClick))
      })
      if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
          if (entries[0]?.isIntersecting) set(index)
          else window.clearTimeout(timer)
        }, { threshold: 0.35 })
        observer.observe(journey)
        cleanups.push(() => observer.disconnect())
      } else set(index)
    }

    const stories = [...document.querySelectorAll<HTMLElement>('[data-sth]')]
    if (stories.length) {
      const runStory = () => {
        stories.forEach((story) => {
          if (reduce || window.matchMedia('(max-width:760px)').matches) {
            story.querySelectorAll('.sth-i').forEach((item) => item.classList.add('lit'))
            return
          }
          const pin = story.querySelector<HTMLElement>('.sth-pin')
          const track = story.querySelector<HTMLElement>('.sth-track')
          const view = story.querySelector<HTMLElement>('.sth-view')
          const line = track?.querySelector<HTMLElement>('.sth-line')
          const countLabel = story.querySelector<HTMLElement>('.sth-count b')
          if (!pin || !track || !view || !line || !countLabel) return
          const rect = story.getBoundingClientRect()
          const max = rect.height - pin.offsetHeight
          const progress = Math.max(0, Math.min(1, (78 - rect.top) / (max || 1)))
          const distance = Math.max(0, track.scrollWidth - view.clientWidth)
          track.style.transform = `translateX(${-progress * distance}px)`
          const items = [...story.querySelectorAll('.sth-i')]
          const shown = Math.min(items.length, Math.floor(progress * (items.length - 1) + 0.5) + 1)
          items.forEach((item, itemIndex) => item.classList.toggle('lit', itemIndex < shown))
          line.style.setProperty('--p', `${progress * 100}%`)
          countLabel.textContent = String(shown).padStart(2, '0')
        })
      }
      window.addEventListener('scroll', runStory, { passive: true })
      window.addEventListener('resize', runStory)
      runStory()
      if (reduce) document.querySelectorAll('.sth-i').forEach((item) => item.classList.add('lit'))
      cleanups.push(() => {
        window.removeEventListener('scroll', runStory)
        window.removeEventListener('resize', runStory)
      })
    }

    const form = document.getElementById('cform') as HTMLFormElement | null
    if (form) {
      const error = document.getElementById('ferr')
      const ok = document.getElementById('fok')
      const onSubmit = (event: Event) => {
        event.preventDefault()
        const value = (name: string) => (form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement | null)?.value.trim() || ''
        const missing = ['name', 'email', 'subject', 'message'].filter((name) => !value(name))
        const badEmail = !!value('email') && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value('email'))
        form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input,textarea').forEach((field) => {
          field.classList.toggle('bad', missing.includes(field.name) || (field.name === 'email' && badEmail))
        })
        if (!error || !ok) return
        if (missing.length || badEmail) {
          error.textContent = missing.length ? 'Please fill in your name, email, subject and message.' : 'Please enter a valid email address.'
          error.hidden = false
          ok.hidden = true
          return
        }
        error.hidden = true
        const body = `Name: ${value('name')}\nCompany: ${value('company')}\nPhone: ${value('phone')}\nEmail: ${value('email')}\n\n${value('message')}`
        window.location.href = `mailto:developers@propday.com?subject=${encodeURIComponent(value('subject'))}&body=${encodeURIComponent(body)}`
        ok.hidden = false
      }
      form.addEventListener('submit', onSubmit)
      cleanups.push(() => form.removeEventListener('submit', onSubmit))
    }

    return () => cleanups.forEach((fn) => fn())
  }, [pathname, hash, jrIndex, jrTouched, faqOpen, counted])
}
