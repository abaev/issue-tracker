<!-- Список задач -->
 
<script setup lang="ts">
  const props = defineProps<{
    id?: number,
    status?: IssueStatus,
    search?: string,
    mdCols?: number /* Ширина карточки задачи - 1 или 2 колонки, 1 колонка умолчанию */
  } & Pagination>();

  const emit = defineEmits<{
    'update:page': [pagination: Pagination];
  }>();

  const config = useRuntimeConfig();
  const toast = useAppToast();
  const { issues, total, status, error, refresh, clear } = await useIssuesList(props);
  
  const page = ref<number>(props.page ?? 1);
  const rows = computed(() => props.rows ?? config.public.issues.pagination.rows);
  const pages = computed(() => Math.ceil(total.value / rows.value));
  const gridClassesMd = computed(() => {
    let c = 'md:grid-cols-1';

    if(props.mdCols === 2) c = 'md:grid-cols-2'
    
    return c;
  });

  const { loading } = useDelayedLoading(() => status.value === 'pending');

  watch(
    () => props.page,
    (newValue) => page.value = newValue ?? 1,
    { immediate: true }
  );

  function updatePage(p: number) {
    emit('update:page', { page: p, rows: rows.value });
  }

  onMounted(() => {
    watch(
      error,
      (newValue) => {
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
      class="grid grid-cols-1 gap-4"
      :class="gridClassesMd">
      <template v-if="issues.length > 0 && !loading">
        <IssueCard v-for="issue in issues"
          :key="issue.id"
          :issue="issue" />
      </template>

      <template v-if="loading">
        <USkeleton v-for="n in 2"
          class="h-32 w-full bg-accented" />
      </template>
    </div>

    <!-- Нет задач -->
    <UAlert v-if="issues.length === 0 && status === 'success'"
      title="Задачи не найдены" color="neutral" />

    <div v-if="pages > 1"
      class="mt-4 flex flex-1 justify-center">
      <UPagination v-model:page="page"
        :items-per-page="rows"
        :total="total"
        active-color="neutral"
        @update:page="updatePage" />
    </div>  
  </div>
</template>