// popup.ts
// Password generator UI logic.
// Depends on CHAR_SETS exported from ../shared/storage.

import { CHAR_SETS_OPTIONS, type Options } from '../shared/storage'

// ─── DOM refs ────────────────────────────────────────────────────────────────

const slider = document.getElementById('length-slider') as HTMLInputElement
const lengthVal = document.getElementById('length-val')!
const btn = document.getElementById('generate') as HTMLButtonElement
const display = document.getElementById('pass-display')!

const checkboxes: Record<string, HTMLInputElement> = {
  upper: document.getElementById('inc-upper') as HTMLInputElement,
  lower: document.getElementById('inc-lower') as HTMLInputElement,
  numbers: document.getElementById('inc-numbers') as HTMLInputElement,
  symbols: document.getElementById('inc-symbols') as HTMLInputElement,
}

// ─── Entropy-safe random index ────────────────────────────────────────────────
//
// The original `value % setLength` introduces modulo bias when the range of
// Uint32 values is not evenly divisible by setLength. For small charsets the
// bias is negligible, but rejection sampling eliminates it entirely.
// We use Uint16 (0-65535) to keep the rejection probability low for any
// realistic charset size (≤95 printable ASCII chars).

function randomIndex(max: number): number {
  const MASK = 0xffff
  const limit = MASK + 1 - ((MASK + 1) % max) // largest multiple of max ≤ 65536
  let value: number
  do {
    value = window.crypto.getRandomValues(new Uint16Array(1))[0]
  } while (value >= limit)
  return value % max
}

// ─── Password generation ──────────────────────────────────────────────────────

function generatePassword(): void {
  const length = parseInt(slider.value, 10)
  const activeKeys = (Object.keys(checkboxes) as (keyof Options)[]).filter(
    (k) => checkboxes[k].checked,
  )

  if (activeKeys.length === 0) {
    display.textContent = 'Selecione pelo menos um conjunto de caracteres'
    return
  }

  const allChars = activeKeys.map((k) => CHAR_SETS_OPTIONS[k]).join('')

  // Guarantee at least one character from every selected set.
  const password: string[] = activeKeys.map((k) => {
    const set = CHAR_SETS_OPTIONS[k]
    return set[randomIndex(set.length)]
  })

  // Fill remaining slots from the combined charset.
  const remaining = length - password.length
  for (let i = 0; i < remaining; i++) {
    password.push(allChars[randomIndex(allChars.length)])
  }

  // Fisher-Yates shuffle so mandatory characters don't always appear first.
  for (let i = password.length - 1; i > 0; i--) {
    const j = randomIndex(i + 1)
    ;[password[i], password[j]] = [password[j], password[i]]
  }

  const final = password.join('')
  display.textContent = final
  copyToClipboard(final)
}

// ─── Clipboard ────────────────────────────────────────────────────────────────

function copyToClipboard(text: string): void {
  navigator.clipboard
    .writeText(text)
    .then(() => {
      const original = btn.textContent ?? 'Gerar senha'
      btn.textContent = 'Copiado!'
      setTimeout(() => {
        btn.textContent = original
      }, 1500)
    })
    .catch((error: unknown) => {
      console.error('[popup] clipboard write failed:', error)
    })
}

// ─── Event listeners ──────────────────────────────────────────────────────────

slider.addEventListener('input', () => {
  lengthVal.textContent = slider.value
})

btn.addEventListener('click', generatePassword)
