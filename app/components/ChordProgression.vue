<script setup lang="ts">
import { ref } from 'vue'
import type { ChordProgression as ChordProgressionType } from '../data/chordProgressions'
import { useMidi } from '../composables/useMidi'

const props = defineProps<{
  chord: { progression: ChordProgressionType; resolvedChords: string[] }
  bpm: number
}>()

const { playChordProgression } = useMidi()
const playing = ref(false)

async function play() {
  if (playing.value) return
  playing.value = true
  await playChordProgression(props.chord.resolvedChords, props.bpm)
  playing.value = false
}
</script>

<template>
  <div class="font-mono flex flex-col gap-1">
    <div class="text-white/90 tracking-widest">{{ chord.progression.label }}</div>
    <div class="flex items-center gap-3">
      <div class="text-cyan-400 text-sm">{{ chord.resolvedChords.join(' → ') }}</div>
      <button
        class="bg-transparent text-white/40 hover:text-cyan-400 text-xs cursor-pointer transition-colors"
        :class="{ 'text-cyan-400': playing }"
        :disabled="playing"
        @click="play"
      >{{ playing ? '▶︎...' : '▶︎' }}</button>
    </div>
    <div class="text-white/30 text-xs">{{ chord.progression.mood }}</div>
  </div>
</template>
