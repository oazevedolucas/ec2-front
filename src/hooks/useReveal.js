import { useEffect } from 'react'

// Reveal-on-scroll: adds .is-visible to any [data-reveal] element when it enters
// the viewport. One shared observer, respects prefers-reduced-motion.
export function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('[data-reveal]'))
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduce) {
      els.forEach((el) => el.classList.add('is-visible'))
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )

    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

// Animated integer counter that starts when its element scrolls into view.
export function useCountUp(ref, target, { duration = 1600 } = {}) {
  useEffect(() => {
    const el = ref.current
    if (!el || typeof target !== 'number') return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      el.textContent = String(target)
      return
    }

    let raf
    let started = false
    const ease = (t) => 1 - Math.pow(1 - t, 3)

    const run = (startTime) => {
      const step = (now) => {
        const p = Math.min((now - startTime) / duration, 1)
        el.textContent = String(Math.round(ease(p) * target))
        if (p < 1) raf = requestAnimationFrame(step)
      }
      raf = requestAnimationFrame(step)
    }

    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started) {
            started = true
            run(performance.now())
            obs.disconnect()
          }
        })
      },
      { threshold: 0.5 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [ref, target, duration])
}
