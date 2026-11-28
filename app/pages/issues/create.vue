<!-- Создание задачи -->
 
<script setup lang="ts">
  import type { FormSubmitEvent } from '@nuxt/ui';
  import { createIssueInputFormSchema } from '#shared/schemas/issue.schemas.ts';

  const newIssue = reactive<Partial<CreateIssueInputForm>>({
    title: '',
    description: undefined
  });

  const toast = useToast();

  async function onSubmit(event: FormSubmitEvent<CreateIssueInputForm>) {
    // TODO: Остановился тут - $fetch создания задачи
    toast.add({ title: 'Success', description: 'The form has been submitted.', color: 'success' });
    console.log(event.data);
  }
</script>

<template>
  <UCard>
    <template #title>
      Создание задачи
    </template>

    <UForm :schema="createIssueInputFormSchema"
      :state="newIssue"
      class="space-y-4"
      @submit="onSubmit">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="md:col-start-1">
          <UFormField label="Название" name="title" required
            class="w-full">
            <UInput v-model="newIssue.title" class="w-full"/>
          </UFormField>
        </div>

        <div class="md:col-start-1">
          <UFormField label="Описание" name="description" class="w-full">
             <UTextarea v-model="newIssue.description" class="w-full"
              autoresize
              :maxrows="10"/>
          </UFormField>
        </div>
        
        <div class="md:col-start-1">
          <UButton type="submit"
            label="Создать"
            size="xl" />
        </div>
      </div>
    </UForm>
  </UCard>
</template>