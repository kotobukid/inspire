<script setup lang="ts">
import {onMounted, computed, ref} from 'vue'
import {useInspiration} from '../composables/useInspiration'
import {usePngExport} from '../composables/usePngExport'

const {result, generate} = useInspiration()
const {exportToPng} = usePngExport()
const cardRef = ref<{ $el: HTMLElement } | null>(null)
const cardWrapperRef = ref<HTMLElement | null>(null)

onMounted(() => generate())

async function savePng() {
  if (!cardWrapperRef.value) return
  await exportToPng(cardWrapperRef.value, 'inspire.png')
}

function hexToHsl(hex: string): [number, number, number] {
  const r = parseInt(hex.slice(1, 3), 16) / 255
  const g = parseInt(hex.slice(3, 5), 16) / 255
  const b = parseInt(hex.slice(5, 7), 16) / 255
  const max = Math.max(r, g, b), min = Math.min(r, g, b)
  const l = (max + min) / 2
  if (max === min) return [0, 0, l]
  const d = max - min
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
  let h: number
  if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6
  else if (max === g) h = ((b - r) / d + 2) / 6
  else h = ((r - g) / d + 4) / 6
  return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)]
}

const gradientDirections = ['to right', 'to bottom', 'to bottom right', 'to bottom left', '135deg', '45deg']

const bgGradient = computed(() => {
  if (!result.value) return 'background: #0a0a0a'
  const cols = result.value.colors
  if (!cols.length) return 'background: #0a0a0a'
  const dirIndex = cols.reduce((acc, c) => acc + parseInt(c.hex.slice(1), 16), 0) % gradientDirections.length
  const dir = gradientDirections[dirIndex]
  const stops = cols.map((c, i) => {
    const [h, , l] = hexToHsl(c.hex)
    const pct = Math.round((i / Math.max(cols.length - 1, 1)) * 100)
    return `hsl(${h}, 50%, ${Math.max(l, 8)}%) ${pct}%`
  })
  if (stops.length === 1) stops.push(stops[0])
  return `background: linear-gradient(${dir}, ${stops.join(', ')})`
})
</script>

<template>
  <div class="min-h-screen text-white flex flex-col items-center py-6 px-1 sm:py-10 sm:px-4 gap-6" :style="bgGradient">
    <h1 class="font-mono text-2xl tracking-[0.3em] text-white/80 uppercase">Inspire</h1>

    <div class="flex gap-3">
      <button
          class="font-mono text-sm px-4 py-2 bg-transparent border border-white/20 rounded hover:border-white/50 hover:text-white text-white/70 transition-colors cursor-pointer"
          @click="generate()"
      >
        🎲 生成
      </button>
      <button
          class="font-mono text-sm px-4 py-2 bg-transparent border border-white/20 rounded hover:border-white/50 hover:text-white text-white/70 transition-colors cursor-pointer"
          @click="savePng"
      >
        📷 PNG保存
      </button>
    </div>

    <div ref="cardWrapperRef" class="card-frame rounded-2xl mx-auto" :style="bgGradient">
      <InspirationCard
          v-if="result"
          ref="cardRef"
          :result="result"
          @regenerate-colors="generate({ keepKeywords: true, keepMusic: true, keepChord: true, keepConstraint: true })"
          @regenerate-keywords="generate({ keepColors: true, keepMusic: true, keepChord: true, keepConstraint: true })"
          @regenerate-music="generate({ keepColors: true, keepKeywords: true, keepChord: true, keepConstraint: true })"
          @regenerate-chord="generate({ keepColors: true, keepKeywords: true, keepMusic: true, keepConstraint: true })"
          @regenerate-constraint="generate({ keepColors: true, keepKeywords: true, keepMusic: true, keepChord: true })"
      />
    </div>
  </div>
</template>

<style scoped>
.card-frame {
  box-sizing: border-box;
  width: min(100%, 488px);
  padding: 4px;
}

.card-frame[data-png-export] {
  width: 488px;
  max-width: none;
}
</style>
