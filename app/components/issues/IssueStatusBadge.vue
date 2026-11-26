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
</script>

<template>
  <UBadge :color="color" variant="outline">{{ status }}</UBadge>
</template>