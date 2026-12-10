<script setup lang="ts">
  const { status }= defineProps<{
    status: IssueStatus
  }>();

  const color = computed(() => {
    switch (status) {
      case 'open':
        return 'issue-status-open';
      
      case 'in_progress':
        return 'issue-status-in-progress';
      
      case 'closed':
        return 'neutral'
    }
  });

  const statusText = computed(() => ISSUE_STATUSES.find(s => s.name === status)?.text ?? '');
</script>

<template>
  <UBadge :color="color" variant="outline">{{ statusText }}</UBadge>
</template>