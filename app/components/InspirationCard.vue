<script setup lang="ts">
import {ref} from 'vue'
import type {InspirationResult} from '../composables/useInspiration'

defineProps<{ result: InspirationResult }>()
defineEmits<{
  'regenerate-colors': []
  'regenerate-keywords': []
  'regenerate-music': []
  'regenerate-chord': []
  'regenerate-constraint': []
}>()

const memo = ref('')
</script>

<template>
  <div
      class="box-border w-full max-w-[480px] mx-auto bg-[#111] border border-white/10 rounded-xl p-4 sm:p-6 flex flex-col gap-4 font-mono">

    <!-- Colors -->
    <section class="flex flex-col gap-2 pb-4 border-b border-white/10">
      <div class="flex items-center justify-between">
        <span class="text-xs text-white/40 uppercase tracking-widest">Color</span>
        <button class="bg-transparent text-white/30 hover:text-white/80 text-sm cursor-pointer"
                @click="$emit('regenerate-colors')">🔄
        </button>
      </div>
      <ColorChip :colors="result.colors"/>
    </section>

    <!-- Texture / Shape -->
    <section class="flex flex-col gap-2 pb-4 border-b border-white/10">
      <span class="text-xs text-white/40 uppercase tracking-widest">Texture</span>
      <div class="text-white/80 text-sm">{{ result.texture }}</div>
    </section>

    <!-- Keywords -->
    <section class="flex flex-col gap-2 pb-4 border-b border-white/10">
      <div class="flex items-center justify-between">
        <span class="text-xs text-white/40 uppercase tracking-widest">Keywords</span>
        <button class="bg-transparent text-white/30 hover:text-white/80 text-sm cursor-pointer"
                @click="$emit('regenerate-keywords')">🔄
        </button>
      </div>
      <KeywordDisplay :keywords="result.keywords"/>
    </section>

    <!-- Music -->
    <section class="flex flex-col gap-2 pb-4 border-b border-white/10">
      <div class="flex items-center justify-between">
        <span class="text-xs text-white/40 uppercase tracking-widest">Music</span>
        <button class="bg-transparent text-white/30 hover:text-white/80 text-sm cursor-pointer"
                @click="$emit('regenerate-music')">🔄
        </button>
      </div>
      <MusicParams :music="result.music"/>
    </section>

    <!-- Chord -->
    <section class="flex flex-col gap-2 pb-4 border-b border-white/10">
      <div class="flex items-center justify-between">
        <span class="text-xs text-white/40 uppercase tracking-widest">Chord</span>
        <button class="bg-transparent text-white/30 hover:text-white/80 text-sm cursor-pointer"
                @click="$emit('regenerate-chord')">🔄
        </button>
      </div>
      <ChordProgression :chord="result.chord" :bpm="result.music.bpm"/>
    </section>

    <!-- Constraint -->
    <section class="flex flex-col gap-2 pb-4 border-b border-white/10">
      <div class="flex items-center justify-between">
        <span class="text-xs text-white/40 uppercase tracking-widest">Constraint</span>
        <button class="bg-transparent text-white/30 hover:text-white/80 text-sm cursor-pointer"
                @click="$emit('regenerate-constraint')">🔄
        </button>
      </div>
      <div class="text-yellow-400/90 text-sm">{{ result.constraint.text }}</div>
      <div class="text-white/30 text-xs">{{ result.constraint.category }}</div>
    </section>

    <!-- Memo -->
    <section class="flex flex-col gap-2">
      <span class="text-xs text-white/40 uppercase tracking-widest">Memo</span>
      <MemoField v-model="memo"/>
    </section>

  </div>
</template>
