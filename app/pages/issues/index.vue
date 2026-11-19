<!-- Список задач -->
 
<script setup lang="ts">
  definePageMeta({
    name: 'issues'
  });

  const { data, status, error, refresh, clear } = await useFetch('/api/issues');
</script>

<template>
  <div>
    Список задач
  </div>
</template>