<script setup lang="ts">
defineProps<{ modelValue: string }>()
defineEmits<{ 'update:modelValue': [value: string] }>()
</script>

<template>
  <textarea
    class="w-full bg-white/5 border border-white/10 rounded p-2 text-white/80 font-mono text-sm resize-none focus:outline-none focus:border-white/30"
    rows="3"
    placeholder="メモ..."
    :value="modelValue"
    @input="$emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
  />
</template>
