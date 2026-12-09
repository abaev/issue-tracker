<!-- Редактирование задачи -->
 
<script setup lang="ts">
  definePageMeta({
    props: true,
    middleware: ['protected']
  });
  
  const props = defineProps<{ id?: string }>();
</script>

<template>
  <div>
    Редактирование задачи {{ props.id }}
  </div>
</template>