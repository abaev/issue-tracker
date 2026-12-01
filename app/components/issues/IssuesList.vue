<!-- Список задач -->
 
<script setup lang="ts">
  const props = defineProps<{
    id?: number,
    status?: IssueStatus,
    search?: string
  } & Pagination>();

  const toast = useAppToast();

  const { issues, total, status, error, refresh, clear } = await useIssuesList(props);

  onMounted(() => {
    watch(
      error,
      newValue => {
        if(newValue) {
          if(import.meta.dev) console.error(newValue);
          
          toast.add({ title: 'Ошибка', description: 'Ошибка получения задач', color: 'error' });
        }
      },
      { immediate: true }
    );
  });
</script>

<template>
  <div>
    <div v-if="issues.length > 0 || status === 'pending'"
      class="grid grid-cols-1 md:grid-cols-2 gap-4">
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

    <!-- Нет задач -->
    <UAlert v-if="issues.length === 0 && status === 'success'"
      title="Задачи не найдены" color="neutral" />
  </div>
</template>