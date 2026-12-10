<!-- Список задач -->
 
<script setup lang="ts">
  const props = defineProps<{
    id?: number,
    status?: IssueStatus,
    search?: string
  } & Pagination>();

  const emit = defineEmits<{
    'update:page': [pagination: Pagination];
  }>();

  const config = useRuntimeConfig();
  const toast = useAppToast();
  const { issues, total, status, error, refresh, clear } = await useIssuesList(props);
  
  // const id = ref<number | null>(props.id ?? null);
  // const issueStatus = ref<IssueStatus>(props.status ?? 'open');
  // const search = ref<string>(props.search ?? '');

  const page = ref<number>(props.page ?? 1);
  const rows = computed(() => props.rows ?? config.public.issues.pagination.rows);
  const pages = computed(() => Math.ceil(total.value/rows.value));

  const { loading } = useDelayedLoading(() => status.value === 'pending')

  // watchEffect(() => {
  //   id.value = props.id ?? null;
  //   issueStatus.value = props.status ?? 'open';
  //   search.value = props.search ?? '';
  //   page.value = props.page ?? 1
  // });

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
      class="grid grid-cols-1 md:grid-cols-2 gap-4">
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