<!-- Создание задачи -->
 
<script setup lang="ts">
  import type { FormSubmitEvent } from '@nuxt/ui';
  import { createIssueInputFormSchema } from '#shared/schemas/issue.schemas.ts';

  definePageMeta({
    middleware: ['protected']
  });

  const newIssue = reactive<Partial<CreateIssueInputForm>>({
    title: '',
    description: undefined
  });

  const toast = useAppToast();
  const router = useRouter();
  const creating = ref<boolean>(false);

  async function createIssue(event: FormSubmitEvent<CreateIssueInputForm>) {
    creating.value = true;

    try {
      const data = await $fetch('/api/issues', {
        method: 'POST',
        body: event.data
      });

      toast.add({ title: 'Успешно', description: 'Задача создана', color: 'success' });
      router.push({ name: 'issues-id', params: { id: data.issue.id } });
    
    } catch (error) {
      toast.add({ title: 'Ошибка', description: 'Ошибка создания задачи', color: 'error' });

    } finally {
      creating.value = false;
    }
  }
</script>

<template>
  <UCard>
    <template #title>
      Создание задачи
    </template>

    <UForm :schema="createIssueInputFormSchema"
      :state="newIssue"
      @submit="createIssue">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div class="sm:col-start-1">
          <UFormField label="Название" name="title" required
            class="w-full">
            <UInput v-model="newIssue.title" class="w-full"/>
          </UFormField>
        </div>

        <div class="sm:col-start-1">
          <UFormField label="Описание" name="description" class="w-full">
             <UTextarea v-model="newIssue.description" class="w-full"
              autoresize
              :maxrows="10"/>
          </UFormField>
        </div>
        
        <div class="sm:col-start-1">
          <UButton type="submit"
            label="Создать"
            size="xl"
            :loading="creating" />
        </div>
      </div>
    </UForm>
  </UCard>
</template>