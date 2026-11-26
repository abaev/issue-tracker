<!-- Список задач -->
 
<script setup lang="ts">
  const props = defineProps<{
    id?: number,
    status?: IssueStatus,
    search?: string
  } & Pagination>();

  const { issues, total, status, error, refresh, clear } = await useIssuesList(props);
</script>

<template>
  <div>
    <template v-if="issues.length > 0">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <IssueCard v-for="issue in issues"
          :key="issue.id"
          :issue="issue" />
      </div>
    </template>
  </div>
</template>