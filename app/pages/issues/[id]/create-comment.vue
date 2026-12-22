<!-- Создание комментария -->
 
<script setup lang="ts">
  import type { FormSubmitEvent } from '@nuxt/ui';
  import { createCommentInputFormSchema } from '#shared/schemas/comment.schemas.ts';

  definePageMeta({
    props: true,
    middleware: ['protected']
  });

  const newComment = reactive<Partial<CreateCommentInputForm>>({
    text: undefined
  });
  
  const toast = useAppToast();
  const props = defineProps<{ id: string }>();
  const { issueId } = useIssueIdRouteParam(() => props.id);
  const creating = ref<boolean>(false);
  const { user } = useAuth();
  const router = useRouter();

  async function createComment(event: FormSubmitEvent<CreateCommentInputForm>) {
    creating.value = true;

    try {
      const data = await $fetch('/api/issues/comments', {
        method: 'POST',
        body: {
          ...event.data,
          issueId: issueId.value
        }
      });

      toast.add({ title: 'Успешно', description: 'Комментарий добавлен', color: 'success' });
      router.push({ name: 'issues-id', params: { id: issueId.value } });
    
    } catch (error) {
      toast.add({ title: 'Ошибка', description: 'Ошибка добавления комментария', color: 'error' });

    } finally {
      creating.value = false;
    }
  }

  function cancel() {
    if(window.history.length > 1) {
      router.back();
    
    } else router.push({ name: 'issues-id', params: { id: issueId.value } })
  }
</script>

<template>
  <div class="space-y-4">
    <IssuesList :id="issueId"
      :page="1"
      :rows="1" />

    <UCard>
      <template #title>
        Добавить комментарий
      </template>

      <UForm :schema="createCommentInputFormSchema"
        :state="newComment"
        @submit="createComment">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div class="sm:col-start-1">
            <UFormField label="Комментарий" name="text" class="w-full">
              <UTextarea v-model="newComment.text" class="w-full"
                autoresize
                :maxrows="10"/>
            </UFormField>
          </div>
          
          <div class="sm:col-start-1 space-x-4">
            <UButton type="submit"
              label="Добавить"
              size="xl"
              :loading="creating" />

            <UButton label="Отмена"
              size="xl" variant="outline"
              @click="cancel" />
          </div>
        </div>
      </UForm>
    </UCard>
  </div>
</template>