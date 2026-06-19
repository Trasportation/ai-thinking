<template>
  <span
    v-show="visible"
    ref="spanRef"
    class="verb-loader"
    :class="className"
  />
</template>

<script setup>
import { ref, onUnmounted } from 'vue'

const props = defineProps({
  verbs: {
    type: Array,
    required: true,
  },
  className: {
    type: String,
    default: '',
  },
})

const STEP_MS = 60
const HOLD_MS = 3000
const CURSOR = '█'

const visible = ref(false)
const spanRef = ref(null)

const state = {
  running: false,
  pool: [],
  current: '',
  frameTimer: null,
  holdTimer: null,
}

const refill = () => {
  state.pool = [...props.verbs]
  for (let i = state.pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[state.pool[i], state.pool[j]] = [state.pool[j], state.pool[i]]
  }
  if (state.current && state.pool[0] === state.current) {
    state.pool.push(state.pool.shift())
  }
}

const next = () => {
  if (!state.pool.length) refill()
  return state.pool.shift()
}

const animateTo = (target, done) => {
  clearTimeout(state.frameTimer)
  const el = spanRef.value
  if (!el) return

  const from = state.current
  const maxLen = Math.max(from.length, target.length)
  let pos = 0

  const step = () => {
    if (pos >= maxLen) {
      state.current = target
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
    state.frameTimer = setTimeout(step, STEP_MS)
  }

  step()
}

const cycle = () => {
  const word = next()
  animateTo(word, () => {
    if (!state.running) return
    state.holdTimer = setTimeout(() => {
      if (state.running) cycle()
    }, HOLD_MS)
  })
}

const start = () => {
  if (state.running) return
  state.running = true
  visible.value = true
  cycle()
}

const stop = () => {
  state.running = false
  clearTimeout(state.frameTimer)
  clearTimeout(state.holdTimer)
  state.current = ''
  state.pool = []
  if (spanRef.value) spanRef.value.textContent = ''
  visible.value = false
}

onUnmounted(() => {
  clearTimeout(state.frameTimer)
  clearTimeout(state.holdTimer)
})

defineExpose({ start, stop })
</script>

<style scoped>
.verb-loader {
  font-family: 'Courier New', Courier, monospace;
  font-size: 1.4rem;
  font-weight: 500;
  color: #6b7280;
  letter-spacing: 0.04em;
  min-width: 1ch;
}
</style>
