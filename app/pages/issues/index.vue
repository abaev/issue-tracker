<!-- Список задач -->
 
<script setup lang="ts">
  definePageMeta({
    name: 'issues'
  });

  const { issues, total, status, error, refresh, clear } = useIssuesList({ id: 1 });

  const isString = computed(() =>  typeof issues.value[0]?.createdAt === 'string')
  const isDate = computed(() =>  issues.value[0]?.createdAt instanceof Date);
</script>

<template>
  <div>
    Список задач
    <div>{{ typeof issues[0]?.createdAt }}</div>
    <div>isString: {{isString}}</div>
    <div>isDate: {{isDate}}</div>
  </div>
</template>