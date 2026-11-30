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
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <template v-if="issues.length > 0">
        <IssueCard v-for="issue in issues"
          :key="issue.id"
          :issue="issue" />
      </template>

      <template v-if="status === 'pending'">
        <USkeleton v-for="n in 2"
          class="h-32 w-full bg-accented" />
      </template>
    </div>
  </div>
</template>