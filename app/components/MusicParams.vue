<script setup lang="ts">
import { ref } from 'vue'
import { useMidi } from '../composables/useMidi'

const props = defineProps<{
  music: { bpm: number; key: string; scale: string; scaleLabel: string; musicTexture: string }
}>()

const { playScaleArpeggio } = useMidi()
const playing = ref(false)

const NAMED_SCALES = new Set(['dorian', 'phrygian', 'locrian', 'pentatonic', 'mixolydian'])

async function playArpeggio() {
  if (playing.value) return
  playing.value = true
  await playScaleArpeggio(props.music.key, props.music.scale, props.music.bpm)
  playing.value = false
}
</script>

<template>
  <div class="font-mono grid grid-cols-2 gap-x-6 gap-y-1 text-sm">
    <div class="text-white/50">BPM</div>
    <div class="text-white">{{ music.bpm }}</div>
    <div class="text-white/50">KEY</div>
    <div class="text-white">{{ music.key }}</div>
    <div class="text-white/50">SCALE</div>
    <div class="flex items-center gap-2">
      <span class="text-white">{{ music.scaleLabel }}</span>
      <button
        v-if="NAMED_SCALES.has(music.scale)"
        class="bg-transparent text-white/40 hover:text-cyan-400 text-xs cursor-pointer transition-colors"
        :class="{ 'text-cyan-400': playing }"
        :disabled="playing"
        @click="playArpeggio"
      >{{ playing ? '♩...' : '♩' }}</button>
    </div>
    <div class="text-white/50">TEXTURE</div>
    <div class="text-white">{{ music.musicTexture }}</div>
  </div>
</template>
