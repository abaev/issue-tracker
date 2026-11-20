<!-- Список задач -->
 
<script setup lang="ts">
  definePageMeta({
    name: 'issues'
  });

  const { data, status, error, refresh, clear } = useIssuesList({ id: 1 });
  
  console.log('data', data);
  console.log('status', status);
  console.log('error', error);
</script>

<template>
  <div>
    Список задач
  </div>
</template>