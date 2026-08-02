<script setup lang="ts">
defineProps<{ keywords: { adjective: string; noun: string; verb: string } }>()
</script>

<template>
  <div class="font-mono text-lg tracking-widest text-white/90">
    {{ keywords.adjective }} / {{ keywords.noun }} / {{ keywords.verb }}
  </div>
</template>
