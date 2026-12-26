<script setup lang="ts">
  const { issue }= defineProps<{
    issue: IssueDetails
  }>();

  const { user } = useAuth();
  const { t } = useI18n();
</script>

<template>
  <UCard :ui="{
      root: 'divide-y-0 flex flex-col h-full',
      description: issue.description ? 'mt-2' : null,
      footer: 'mt-auto'
    }">
    <template #title>
      <div class="flex items-center justify-between">
        <div class="flex flex-col">
          <!-- Название -->
          <NuxtLink :to="{ name: 'issues-id', params: { id: issue.id } }">{{ issue.title }}</NuxtLink>

          <!-- Автор и дата -->
          <div class="text-sm font-normal">
            {{ issue.user.name }}
            <AppTime :datetime="issue.createdAt" />
          </div> 
        </div>
        
        <IssueStatusBadge :status="issue.status" />
      </div>
    </template>

    <template #description>
      <div class="text-base">{{ issue.description }}</div>
    </template>

    <template #footer>
      <div class="flex flex-1 items-center justify-between">
        <!-- Количество комментариев -->
        <NuxtLink :to="{ name: 'issues-id', params: { id: issue.id } }"
          class="text-sm">
          {{ t('comments', issue.comments.total) }}
        </NuxtLink>
        
        <!-- Кнопка перехода в редактирование задачи -->
        <UButton v-if="user?.id === issue.userId"
          icon="i-lucide-edit" size="md" color="neutral" variant="ghost"
          :to="{ name: 'issues-id-edit', params: { id: issue.id } }" />
      </div>
    </template>
  </UCard>
</template>