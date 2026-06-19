# ai-thinking

**🇮🇹 Italiano** · [🇬🇧 English](#english)

---

## Italiano

### Cos'è

`ai-thinking` riproduce l'effetto loader di Claude: mostra verbi in sequenza casuale con un'animazione carattere per carattere che ricorda la macchina da scrivere. Ogni carattere viene sostituito singolarmente da un cursore `█` che scorre da sinistra a destra, e al termine di ogni parola vengono aggiunti i tre puntini `...`.

I verbi sono i 183 originali estratti da `@anthropic-ai/claude-code` (es. *Cogitating...*, *Moonwalking...*, *Flibbertigibbeting...*).

### Comportamento

- Ordine casuale senza ripetere lo stesso verbo finché non li ha mostrati tutti
- Transizione carattere per carattere con cursore `█` (60 ms per carattere)
- Pausa di 3 secondi tra un verbo e l'altro
- API minimale: `start()` / `stop()`

### Struttura

```
ai-thinking/
├── verbs.json          # 183 verbi sorgente
│
├── javascript/
│   ├── VerbLoader.js   # Classe ES module
│   ├── VerbLoader.css  # Stili
│   └── test.html       # Pagina demo
│
├── react/
│   ├── VerbLoader.jsx  # Componente React 18 (forwardRef)
│   ├── VerbLoader.css  # Stili
│   └── test.html       # Pagina demo
│
└── vue/
    ├── VerbLoader.vue  # SFC Vue 3 (Composition API)
    └── test.html       # Pagina demo
```

### Utilizzo — JavaScript

```html
<!-- index.html -->
<link rel="stylesheet" href="VerbLoader.css" />
<span id="loader"></span>

<script type="module">
  import { VerbLoader } from './VerbLoader.js'

  const verbs = ['Cogitating', 'Thinking', 'Processing']
  const loader = new VerbLoader(document.getElementById('loader'), verbs)

  loader.start()  // mostra il loader e inizia il ciclo
  loader.stop()   // nasconde il loader e resetta
</script>
```

Il costruttore accetta qualsiasi `HTMLElement` come primo argomento e un array di stringhe come secondo.

### Utilizzo — React

```jsx
import { useRef } from 'react'
import VerbLoader from './VerbLoader'
import verbs from '../verbs.json' // oppure fetch dinamico

export default function MyComponent() {
  const loaderRef = useRef(null)

  return (
    <>
      <VerbLoader ref={loaderRef} verbs={verbs.verbs} />
      <button type="button" onClick={() => loaderRef.current?.start()}>
        Start
      </button>
      <button type="button" onClick={() => loaderRef.current?.stop()}>
        Stop
      </button>
    </>
  )
}
```

Il componente accetta la prop `verbs` (array di stringhe) e opzionalmente `className`. I metodi `start` e `stop` sono esposti via `ref` con `useImperativeHandle`.

### Utilizzo — Vue

```vue
<script setup>
import { ref } from 'vue'
import VerbLoader from './VerbLoader.vue'

const loader = ref(null)
const verbs = ['Cogitating', 'Thinking', 'Processing']
</script>

<template>
  <VerbLoader ref="loader" :verbs="verbs" />
  <button type="button" @click="loader.start()">Start</button>
  <button type="button" @click="loader.stop()">Stop</button>
</template>
```

I metodi `start` e `stop` sono esposti via `defineExpose`.

### Avviare le demo

Le pagine demo caricano `verbs.json` via `fetch`, quindi richiedono un server locale:

```bash
# da qualsiasi cartella che contenga ai-thinking/
npx serve .
# poi apri http://localhost:3000/javascript/test.html
#              http://localhost:3000/react/test.html
#              http://localhost:3000/vue/test.html
```

---

## English

### What it is

`ai-thinking` reproduces Claude's thinking loader: it cycles through verbs in random order using a character-by-character typewriter animation. A `█` cursor sweeps left to right, replacing each character one at a time, and three dots `...` are appended to every word.

The 183 verbs are the originals bundled inside `@anthropic-ai/claude-code` (e.g. *Cogitating...*, *Moonwalking...*, *Flibbertigibbeting...*).

### Behaviour

- Random order — no repetition until all verbs have been shown
- Character-by-character transition with `█` cursor (60 ms per character)
- 3-second pause between verbs
- Minimal API: `start()` / `stop()`

### Structure

```
ai-thinking/
├── verbs.json          # 183 source verbs
│
├── javascript/
│   ├── VerbLoader.js   # ES module class
│   ├── VerbLoader.css  # Styles
│   └── test.html       # Demo page
│
├── react/
│   ├── VerbLoader.jsx  # React 18 component (forwardRef)
│   ├── VerbLoader.css  # Styles
│   └── test.html       # Demo page
│
└── vue/
    ├── VerbLoader.vue  # Vue 3 SFC (Composition API)
    └── test.html       # Demo page
```

### Usage — JavaScript

```html
<!-- index.html -->
<link rel="stylesheet" href="VerbLoader.css" />
<span id="loader"></span>

<script type="module">
  import { VerbLoader } from './VerbLoader.js'

  const verbs = ['Cogitating', 'Thinking', 'Processing']
  const loader = new VerbLoader(document.getElementById('loader'), verbs)

  loader.start()  // show the loader and begin cycling
  loader.stop()   // hide the loader and reset
</script>
```

The constructor takes any `HTMLElement` as the first argument and an array of strings as the second.

### Usage — React

```jsx
import { useRef } from 'react'
import VerbLoader from './VerbLoader'
import verbs from '../verbs.json' // or dynamic fetch

export default function MyComponent() {
  const loaderRef = useRef(null)

  return (
    <>
      <VerbLoader ref={loaderRef} verbs={verbs.verbs} />
      <button type="button" onClick={() => loaderRef.current?.start()}>
        Start
      </button>
      <button type="button" onClick={() => loaderRef.current?.stop()}>
        Stop
      </button>
    </>
  )
}
```

The component accepts a `verbs` prop (string array) and an optional `className`. The `start` and `stop` methods are exposed via `ref` using `useImperativeHandle`.

### Usage — Vue

```vue
<script setup>
import { ref } from 'vue'
import VerbLoader from './VerbLoader.vue'

const loader = ref(null)
const verbs = ['Cogitating', 'Thinking', 'Processing']
</script>

<template>
  <VerbLoader ref="loader" :verbs="verbs" />
  <button type="button" @click="loader.start()">Start</button>
  <button type="button" @click="loader.stop()">Stop</button>
</template>
```

The `start` and `stop` methods are exposed via `defineExpose`.

### Running the demos

The demo pages load `verbs.json` via `fetch`, so they need a local server:

```bash
# from the directory containing ai-thinking/
npx serve .
# then open http://localhost:3000/javascript/test.html
#            http://localhost:3000/react/test.html
#            http://localhost:3000/vue/test.html
```

### Animation detail

Each verb transition works as follows:

```
█omputing...        ← cursor at position 0
C█mputing...        ← types 'C', moves to position 1
Co█puting...
...
Thinkin█...         ← cursor at position 7 (old char 'g' still visible after)
Thinking█...        ← cursor at position 8 (deletes trailing char from longer word)
Thinking...         ← settled — 3 s hold before next verb
```
