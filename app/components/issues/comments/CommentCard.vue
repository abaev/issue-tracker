<script setup lang="ts">
  import { commentResponseSchema } from '#shared/schemas/comment.schemas.ts';
  import type { Comment } from '#shared/types/comment.ts'; /* Явный импорт потому что есть браузерный тип Comment */

  const { comment } = defineProps<{
    comment: CommentDetails
  }>();

  const emit = defineEmits<{
    'delete:comment': [comment: Comment];
  }>();

  const toast = useAppToast();
  const { user } = useAuth();
  const deleting = ref<boolean>(false);

  const openDeleteConfirm = ref<boolean>(false);

  async function deleteComment() {
    try {
      deleting.value = true;
      
      const response = await $fetch(`/api/issues/comments/${comment.id}`, { method: 'DELETE' });

      const parsed = commentResponseSchema.safeParse(response.comment);

      if(parsed.error) {
        throw createError(
          appErrorOptions({
            cause: parsed.error,
            data: {
              code: 'RESPONSE_DATA_ERROR',
              details: schemaErrors(parsed.error)
            }
          })
        );
      }
      
      toast.add({ title: 'Успешно', description: 'Комментарий удален', color: 'success' });

      emit('delete:comment', parsed.data);

    } catch (error) {
      toast.add({ title: 'Ошибка', description: 'Ошибка удаления комментария', color: 'error' });

    } finally {
      deleting.value = false;
    }
  }
</script>

<template>
  <div class="flex flex-col">
    <!-- Автор и дата -->
    <div class="flex flex-1 justify-between items-center">
      <span class="text-sm font-normal">
        {{ comment.user.name }}
        <AppTime :datetime="comment.createdAt" />
      </span>
      
      <!-- Кнопка удалить комментарий -->
      <UButton v-if="user?.id === comment.userId"
        icon="i-lucide-trash" size="md" color="neutral" variant="ghost"
        :loading="deleting"
        @click="openDeleteConfirm = true" />
    </div> 

    <div class="text-base text-black">
      {{ comment.text }}
    </div>

    <!-- Окно подтверждения удаления -->
    <UModal v-model:open="openDeleteConfirm"
      title="Удалить комментарий?"
      :close="{
        color: 'neutral',
        variant: 'ghost'
      }">
      <template #footer>
        <div class="flex w-full gap-4">
          <UButton label="Удалить"
            block size="xl"
            @click="deleteComment" />

          <UButton label="Отмена"
            block size="xl"
            variant="outline"
            @click="openDeleteConfirm = !openDeleteConfirm" />
        </div>
      </template>
    </UModal>
  </div>  
</template>