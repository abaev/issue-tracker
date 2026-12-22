<!-- Просмотр задачи -->

<script setup lang="ts">
  definePageMeta({
    props: true
  });
  
  const config = useRuntimeConfig();

  const props = defineProps<{ id: string }>();
  const { issueId } = useIssueIdRouteParam(() => props.id);
  const page = ref(1);
  const rows = ref(config.public.issues.pagination.rows);

  function updateCommentsPage(event: Pagination) {
    page.value = event.page;
    rows.value = event.rows;
  }
</script>

<template>
  <div class="space-y-4">
    <IssuesList :id="issueId"
      :page="1"
      :rows="1" />

    <CommentsList :issueId="issueId"
      :page="page"
      :rows="rows"
      @update:page="updateCommentsPage" />
  </div>
</template>