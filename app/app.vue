<template>
  <div class="m-0 p-0">
    <NuxtRouteAnnouncer />
    <NuxtPage />
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Inspire',
  style: [
    { children: 'body { margin: 0; padding: 0; }' },
  ],
  link: [
    { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/icons/icon-192.png' },
    { rel: 'icon', type: 'image/png', sizes: '512x512', href: '/icons/icon-512.png' },
    { rel: 'apple-touch-icon', href: '/icons/icon-192.png' },
  ],
})
</script>
