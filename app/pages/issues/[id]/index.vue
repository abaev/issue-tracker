<!-- Просмотр задачи -->

<script setup lang="ts">
  definePageMeta({
    props: true,
  });
  
  const props = defineProps<{ id?: string }>();

  console.log(props.id);
</script>

<template>
  <div>
    Просмотр задачи {{ props.id }}
  </div>
</template>