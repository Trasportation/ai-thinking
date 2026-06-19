const STEP_MS = 60   // ms per character position
const HOLD_MS = 3000 // ms between words
const CURSOR = '█' // █

export class VerbLoader {
  #el
  #verbs
  #pool = []
  #current = ''
  #frameTimer = null
  #holdTimer = null
  #running = false

  constructor(element, verbs) {
    this.#el = element
    this.#verbs = Array.from(verbs)
    this.#el.style.display = 'none'
    this.#el.classList.add('verb-loader')
  }

  #refill() {
    this.#pool = [...this.#verbs]
    for (let i = this.#pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[this.#pool[i], this.#pool[j]] = [this.#pool[j], this.#pool[i]]
    }
    if (this.#current && this.#pool[0] === this.#current) {
      this.#pool.push(this.#pool.shift())
    }
  }

  #next() {
    if (!this.#pool.length) this.#refill()
    return this.#pool.shift()
  }

  #animateTo(target, done) {
    clearTimeout(this.#frameTimer)
    const from = this.#current
    const maxLen = Math.max(from.length, target.length)
    let pos = 0

    const step = () => {
      if (pos >= maxLen) {
        this.#current = target
        this.#el.textContent = target + '...'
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
      this.#el.textContent = chars.join('') + '...'

      pos++
      this.#frameTimer = setTimeout(step, STEP_MS)
    }

    step()
  }

  #cycle() {
    const word = this.#next()
    this.#animateTo(word, () => {
      if (!this.#running) return
      this.#holdTimer = setTimeout(() => {
        if (this.#running) this.#cycle()
      }, HOLD_MS)
    })
  }

  start() {
    if (this.#running) return
    this.#running = true
    this.#el.style.display = ''
    this.#cycle()
  }

  stop() {
    this.#running = false
    clearTimeout(this.#frameTimer)
    clearTimeout(this.#holdTimer)
    this.#current = ''
    this.#pool = []
    this.#el.style.display = 'none'
    this.#el.textContent = ''
  }
}
