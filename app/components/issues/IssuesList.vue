<!-- Список задач -->
 
<script setup lang="ts">
  const props = defineProps<{
    id?: number,
    status?: IssueStatus,
    search?: string,
    page: number,
    rows: number  
  }>();

  const { issues, total, status, error, refresh, clear } = await useIssuesList(props);
</script>

<template>
  <div>
    <div>{{ issues }}</div>
    <div>{{ error }}</div>
    <div>{{ props.search }}</div>
  </div>
</template>