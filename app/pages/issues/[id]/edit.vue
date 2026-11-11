<!-- Редактирование задачи -->
 
<script setup lang="ts">
  definePageMeta({
    props: true,
  });
  
  const props = defineProps<{ id?: string }>();

  console.log(props.id);
</script>

<template>
  <div>
    Редактирование задачи {{ props.id }}
  </div>
</template>