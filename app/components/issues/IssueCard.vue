<script setup lang="ts">
  const { issue }= defineProps<{
    issue: IssueDetails
  }>();
</script>

<template>
  <UCard>
    <template #title>
      <div class="flex items-center justify-between">
        <NuxtLink :to="{ name: 'issues-id', params: { id: issue.id } }">{{ issue.title }}</NuxtLink>
        
        <span class="flex items-center">
          <!-- Кнопка перехода в редактирование задачи -->
          <UButton icon="i-lucide-edit" size="md" color="neutral" variant="ghost" class="mr-4"
            :to="{ name: 'issues-id-edit', params: { id: issue.id } }" />

          <IssueStatusBadge :status="issue.status" />
        </span>
      </div>
    </template>

    <template #description>
      {{ issue.description }}
    </template>
  </UCard>
</template>