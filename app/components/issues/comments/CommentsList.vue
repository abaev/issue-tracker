<!-- Список комментариев -->
 
<script setup lang="ts">
  const props = defineProps<FindCommentInput & Pagination>();

  const emit = defineEmits<{
    'update:page': [pagination: Pagination];
  }>();

  const config = useRuntimeConfig();
  const toast = useAppToast();
  const { comments, total, status, error, refresh, clear } = await useCommentsList(props);
  
  const page = ref<number>(props.page ?? 1);
  const rows = computed(() => props.rows ?? config.public.issues.pagination.rows);
  const pages = computed(() => Math.ceil(total.value / rows.value));
  const { loading } = useDelayedLoading(() => status.value === 'pending');

  watch(
    () => props.page,
    (newValue) => page.value = newValue ?? 1,
    { immediate: true }
  );
  
  onMounted(() => {
    watch(
      error,
      (newValue) => {
        if(newValue) {
          if(import.meta.dev) console.error(newValue);
          
          toast.add({ title: 'Ошибка', description: 'Ошибка получения комментариев', color: 'error' });
        }
      },
      { immediate: true }
    );
  });

  function updatePage(p: number) {
    emit('update:page', { page: p, rows: rows.value });
  }
</script>

<template>
  <div class="space-y-4">
    <!-- Нет комментариев -->
    <UAlert v-if="comments.length === 0 && status === 'success'"
      title="Комментарии не найдены" color="neutral" />

    <UButton size="md" color="neutral" 
      :to="{ name: 'issues-id-create-comment', params: { id: props.issueId } }">
      <UIcon name="i-lucide-plus" />
      Комментарий
    </UButton>

    <UCard v-if="comments.length > 0"
      :ui="{ root: 'divide-y-0' }">
      <template #description>
        <div v-if="comments.length > 0 || status === 'pending'"
          class="grid grid-cols-1 gap-8">
          <template v-if="comments.length > 0 && !loading">
            <CommentCard v-for="comment in comments"
              :key="comment.id"
              :comment="comment"
              @delete:comment="refresh()" />
          </template>

          <template v-if="loading">
            <USkeleton v-for="n in 2"
              class="h-32 w-full bg-accented" />
          </template>
        </div>

        <div v-if="pages > 1"
          class="mt-4 flex flex-1 justify-center">
          <UPagination v-model:page="page"
            :items-per-page="rows"
            :total="total"
            active-color="neutral"
            @update:page="updatePage" />
        </div>
      </template>
    </UCard>
  </div>
</template>