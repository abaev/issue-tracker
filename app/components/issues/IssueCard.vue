<script setup lang="ts">
  const { issue }= defineProps<{
    issue: IssueDetails
  }>();

  const { user } = useAuth();
</script>

<template>
  <UCard>
    <template #title>
      <div class="flex items-center justify-between">
        <div class="flex flex-col">
          <!-- Название -->
          <NuxtLink :to="{ name: 'issues-id', params: { id: issue.id } }">{{ issue.title }}</NuxtLink>

          <!-- Автор и дата -->
          <div class="text-xs font-normal">
            {{ issue.user.name }}

            <AppTime :datetime="issue.createdAt" />
          </div> 
        </div>
        
        <span class="flex items-center">
          <!-- Кнопка перехода в редактирование задачи -->
          <UButton v-if="user?.id === issue.userId"
            icon="i-lucide-edit" size="md" color="neutral" variant="ghost" class="mr-4"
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