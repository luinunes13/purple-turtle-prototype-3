import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import dotActive from '../assets/icons/tour-dot-active.svg'
import dot from '../assets/icons/tour-dot.svg'
import './Tour.css'

const DONE_KEY = 'purple-turtle-3:tour-done'

const currentExtra = (el) => parseFloat(el.style.getPropertyValue('--tour-extra')) || 0

const isDone = () => {
  try {
    return sessionStorage.getItem(DONE_KEY) === '1'
  } catch {
    return false
  }
}

/* Onboarding coach marks: dims the app, cuts a spotlight around each step's
   target, scrolls Home where the step needs it, and shows the tooltip card
   with step dots, Back, Next / Got it, and Skip. */
export default function Tour({ steps, scrollRef }) {
  const [index, setIndex] = useState(() => (isDone() ? -1 : 0))
  const [rect, setRect] = useState(null)
  const layerRef = useRef(null)
  const nextRef = useRef(null)
  const step = steps[index]

  const finish = useCallback(() => {
    try {
      sessionStorage.setItem(DONE_KEY, '1')
    } catch {
      /* ignore */
    }
    setIndex(-1)
    const scroller = scrollRef?.current
    scroller?.scrollTo({ top: 0, behavior: 'smooth' })
    // remove the tour-only space once Home is back at the top
    setTimeout(() => scroller?.style.removeProperty('--tour-extra'), 800)
  }, [scrollRef])

  // The published page may be scaled (CSS zoom); work in the frame's own pixels.
  const scaleOf = () => {
    const layer = layerRef.current
    return layer ? layer.getBoundingClientRect().width / layer.offsetWidth || 1 : 1
  }

  const measure = useCallback(() => {
    const layer = layerRef.current
    const target = step && document.querySelector(step.target)
    if (!layer || !target) return
    const frame = layer.getBoundingClientRect()
    const scale = frame.width / layer.offsetWidth || 1
    const t = target.getBoundingClientRect()
    const [it, ir, ib, il] = step.inset
    setRect({
      top: (t.top - frame.top) / scale - it,
      left: (t.left - frame.left) / scale - il,
      width: t.width / scale + il + ir,
      height: t.height / scale + it + ib,
    })
  }, [step])

  // Scroll Home to where this step needs it, then measure.
  useLayoutEffect(() => {
    if (!step) return
    const scroller = scrollRef?.current
    const target = document.querySelector(step.target)
    if (scroller && target) {
      let top = 0
      if (typeof step.scroll === 'number') {
        const scale = scaleOf()
        const offset = (target.getBoundingClientRect().top - scroller.getBoundingClientRect().top) / scale
        top = scroller.scrollTop + offset - step.scroll
        // Home ends just below this card, so it can't normally scroll this far.
        // Add empty space at the end (hidden under the overlay) for the tour only.
        const extra = top - (scroller.scrollHeight - scroller.clientHeight - currentExtra(scroller))
        scroller.style.setProperty('--tour-extra', `${Math.max(0, Math.ceil(extra))}px`)
      }
      scroller.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
    }
    measure()
  }, [step, measure, scrollRef])

  useEffect(() => {
    if (!step) return
    const scroller = scrollRef?.current
    window.addEventListener('resize', measure)
    scroller?.addEventListener('scroll', measure, { passive: true })
    const onKey = (e) => e.key === 'Escape' && finish()
    window.addEventListener('keydown', onKey)
    nextRef.current?.focus({ preventScroll: true })
    return () => {
      window.removeEventListener('resize', measure)
      scroller?.removeEventListener('scroll', measure)
      window.removeEventListener('keydown', onKey)
    }
  }, [step, measure, finish, scrollRef])

  if (!step) return null

  const isLast = index === steps.length - 1
  const next = () => (isLast ? finish() : setIndex(index + 1))
  const cardTop = rect
    ? step.card.fromTop !== undefined
      ? rect.top + step.card.fromTop
      : rect.top + rect.height + step.card.gap
    : 0

  return (
    <div className="tour" ref={layerRef} role="dialog" aria-modal="true" aria-label={`Welcome tour, step ${index + 1} of ${steps.length}`}>
      {rect && (
        <div
          className="tour__spotlight"
          style={{ top: rect.top, left: rect.left, width: rect.width, height: rect.height }}
        />
      )}

      <button type="button" className="tour__skip" onClick={finish}>
        Skip
      </button>

      {rect && (
        <div className="tour__card" style={{ top: cardTop, left: step.card.left }}>
          <p className="tour__text" aria-live="polite">
            {step.text}
          </p>
          <div className="tour__footer">
            <div className="tour__progress">
              <span className="tour__dots" aria-hidden="true">
                {steps.map((_, i) => (
                  <img key={i} src={i === index ? dotActive : dot} alt="" width="7" height="7" />
                ))}
              </span>
              {index > 0 && (
                <button type="button" className="tour__back" onClick={() => setIndex(index - 1)}>
                  Back
                </button>
              )}
            </div>
            <button type="button" className="tour__next" ref={nextRef} onClick={next}>
              {isLast ? step.finish ?? 'Done' : 'Next'}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
