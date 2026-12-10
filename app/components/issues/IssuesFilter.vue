<script setup lang="ts">
  import type { FormSubmitEvent } from '@nuxt/ui';
  import { findIssueFilterSchema } from '#shared/schemas/issue.schemas.ts';

  const props = defineProps<{
    status?: IssueStatus,
    search?: string,
    loading?: boolean
  }>();

  const emit = defineEmits<{
    'update:filter': [filter: FindIssueFilter];
  }>();

  const issueFilter = reactive<Partial<FindIssueFilter>>({});
  const show = ref<boolean>(false);

  watchEffect(() => {
    issueFilter.status = props.status;
    issueFilter.search = props.search ?? '';
  });

  function findIssues(event: FormSubmitEvent<FindIssueFilter>) {
    emit('update:filter', event.data);
  }

  function resetFilters() {
    issueFilter.status = undefined;
    issueFilter.search = '';

    emit('update:filter', issueFilter);
  }
</script>

<template>
  <UCard>
    <template #title>
      <div class="flex flex-1 justify-between items-center">
        Фильтры

        <UButton :icon="show ? 'i-lucide-chevron-up' : 'i-lucide-chevron-down'"
          size="md" color="neutral" variant="ghost"
          @click="show = !show" />
      </div>  
    </template>

    <template #default v-if="show">
      <UForm :schema="findIssueFilterSchema"
        :state="issueFilter"
        @submit="findIssues">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <UFormField label="Название" name="search"
            class="w-full">
            <UInput v-model="issueFilter.search" class="w-full"/>
          </UFormField>

          <div>
            <UFormField label="Статус" name="status"
              class="w-full">
              <USelect v-model="issueFilter.status"
                :items="ISSUE_STATUSES"
                value-key="name"
                label-key="text"
                class="w-full" />
            </UFormField> 
          </div>
        </div>

        <div>
          <UButton type="submit"
            label="Найти"
            class="mr-4"
            :loading="props.loading" />

          <UButton label="Сбросить фильтры"
            variant="outline"
            @click="resetFilters" />
        </div>
      </UForm>
    </template>
  </UCard>
</template>
