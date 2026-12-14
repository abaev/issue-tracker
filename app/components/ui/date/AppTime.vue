<script setup lang="ts">
  const { datetime } = defineProps<{ datetime: Date | number | string }>();
</script>

<template>
  <NuxtTime :datetime="datetime"
    locale="ru-RU"
    year="numeric"
    month="2-digit"
    day="2-digit"
    hour="2-digit"
    minute="2-digit" />
</template>