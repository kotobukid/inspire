<script setup lang="ts">
import type { ColorEntry } from '../data/colors'

defineProps<{ colors: ColorEntry[] }>()

function isLight(hex: string): boolean {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return (r * 299 + g * 587 + b * 114) / 1000 > 80
}
</script>

<template>
  <div class="flex gap-4 flex-wrap">
    <div v-for="color in colors" :key="color.hex" class="flex flex-col items-center gap-1">
      <div
        :class="['w-10 h-10 rounded-full border', isLight(color.hex) ? 'border-white/20' : 'border-white/70']"
        :style="{ backgroundColor: color.hex }"
      />
      <span class="text-xs font-mono text-white/60">{{ color.hex }}</span>
      <span class="text-xs text-white/80">{{ color.name }}</span>
    </div>
  </div>
</template>
