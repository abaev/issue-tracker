<!-- Просмотр задачи -->

<script setup lang="ts">
  definePageMeta({
    props: true
  });
  
  const props = defineProps<{ id: string }>();
  const { issueId } = useIssueIdRouteParam(() => props.id);
</script>

<template>
  <div>
    <IssuesList :id="issueId"
      :page="1"
      :rows="1" />
  </div>
</template>