import { forwardRef, useImperativeHandle, useRef, useState, useEffect } from 'react'
import './VerbLoader.css'

const STEP_MS = 60
const HOLD_MS = 3000
const CURSOR = '█'

const VerbLoader = forwardRef(function VerbLoader({ verbs, className = '' }, ref) {
  const [visible, setVisible] = useState(false)
  const spanRef = useRef(null)
  const stateRef = useRef({
    running: false,
    pool: [],
    current: '',
    frameTimer: null,
    holdTimer: null,
  })

  const refill = () => {
    const s = stateRef.current
    s.pool = [...verbs]
    for (let i = s.pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[s.pool[i], s.pool[j]] = [s.pool[j], s.pool[i]]
    }
    if (s.current && s.pool[0] === s.current) s.pool.push(s.pool.shift())
  }

  const next = () => {
    const s = stateRef.current
    if (!s.pool.length) refill()
    return s.pool.shift()
  }

  const animateTo = (target, done) => {
    const s = stateRef.current
    clearTimeout(s.frameTimer)
    const el = spanRef.current
    if (!el) return

    const from = s.current
    const maxLen = Math.max(from.length, target.length)
    let pos = 0

    const step = () => {
      if (pos >= maxLen) {
        s.current = target
        el.textContent = target + '...'
        done()
        return
      }

      const chars = []
      for (let i = 0; i < maxLen; i++) {
        if (i < pos) {
          if (i < target.length) chars.push(target[i])
        } else if (i === pos) {
          chars.push(CURSOR)
        } else {
          if (i < from.length) chars.push(from[i])
        }
      }
      el.textContent = chars.join('') + '...'

      pos++
      s.frameTimer = setTimeout(step, STEP_MS)
    }

    step()
  }

  const cycle = () => {
    const s = stateRef.current
    const word = next()
    animateTo(word, () => {
      if (!s.running) return
      s.holdTimer = setTimeout(() => {
        if (s.running) cycle()
      }, HOLD_MS)
    })
  }

  useImperativeHandle(ref, () => ({
    start() {
      const s = stateRef.current
      if (s.running) return
      s.running = true
      setVisible(true)
      cycle()
    },
    stop() {
      const s = stateRef.current
      s.running = false
      clearTimeout(s.frameTimer)
      clearTimeout(s.holdTimer)
      s.current = ''
      s.pool = []
      if (spanRef.current) spanRef.current.textContent = ''
      setVisible(false)
    },
  }))

  useEffect(() => {
    return () => {
      const s = stateRef.current
      clearTimeout(s.frameTimer)
      clearTimeout(s.holdTimer)
    }
  }, [])

  return (
    <span
      className={`verb-loader${className ? ` ${className}` : ''}`}
      style={{ display: visible ? 'inline-block' : 'none' }}
      ref={spanRef}
    />
  )
})

export default VerbLoader
