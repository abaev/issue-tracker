<script setup lang="ts">
  const { issue }= defineProps<{
    issue: IssueDetails
  }>();
</script>

<template>
  <UCard>
    <template #title>
      <div class="flex items-center justify-between">
        {{ issue.title }}

        <IssueStatusBadge :status="issue.status"/>
      </div>
    </template>

    <template #description>
      {{ issue.description }}
    </template>
  </UCard>
</template>