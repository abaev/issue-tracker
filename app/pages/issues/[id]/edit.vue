<!-- Редактирование задачи -->
 
<script setup lang="ts">
  import type { FormSubmitEvent } from '@nuxt/ui';
  import { issueIdSchema, updateIssueInputFormSchema, issueResponseSchema } from '#shared/schemas/issue.schemas.ts';

  definePageMeta({
    props: true,
    middleware: ['protected']
  });
  
  const router = useRouter();
  const toast = useAppToast();
  const props = defineProps<{ id: string }>();
  const issueId = ref<number | undefined>();
  const upadating = ref<boolean>(false);
  const { user } = useAuth();

  const { issues, total, status, error, refresh, clear } = await useIssuesList({
    id: issueId,
    userId: user.value?.id,
    page: 1,
    rows: 1
  });

  const newIssue = reactive<Partial<UpdateIssueInputForm>>({
    title: undefined,
    description: undefined,
    status: undefined
  });

  const oldIssue = ref<Issue | null>(null);

  watch(
    () => props.id,
    newValue => {
      const parsed = issueIdSchema.safeParse(Number(newValue));

      if(parsed.error) {
        // Невалидный id задачи в URL
        throw createError(
          appErrorOptions({
            cause: parsed.error,
            data: {
              code: 'INVALID_ROUTE_PARAM',
              details: schemaErrors(parsed.error)
            },
            message: 'Некорректный id задачи'
          })
        );
      }

      issueId.value = parsed.data;
    },
    { immediate: true }
  );

  const hasChanges = computed(() => {
    if(!oldIssue.value) return false;

    if(newIssue.title !== oldIssue.value.title
      || newIssue.description !== oldIssue.value.description
      || newIssue.status !== oldIssue.value.status) {
      
      return true;
    
    } else return false;
  });

  watch(
    () => issues.value[0],
    newValue => {
      if(newValue) {
        newIssue.title = newValue.title;
        newIssue.description = newValue.description;
        newIssue.status = newValue.status;
      
      } else {
        newIssue.title = undefined;
        newIssue.description = undefined;
        newIssue.status = undefined;
      }

      oldIssue.value = structuredClone(unref(newValue) ?? null);
    },
    { immediate: true, deep: true }
  );

  onMounted(() => {
    watch(
      error,
      (newValue) => {
        if(newValue) {
          if(import.meta.dev) console.error(newValue);

          let description = 'Ошибка получения задачи';

          if(hasErrorCode(error, 'FORBIDDEN')) description = 'Запрещено';
          
          toast.add({ title: 'Ошибка', description, color: 'error' });
        }
      },
      { immediate: true }
    );
  });

  async function updateIssue(event: FormSubmitEvent<UpdateIssueInputForm>) {
    upadating.value = true;

    try {
      const response = await $fetch('/api/issues', {
        method: 'PATCH',
        body: { ...event.data, id: issueId.value }
      });

      const parsed = issueResponseSchema.safeParse(response.issue);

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

      oldIssue.value = parsed.data;

      toast.add({ title: 'Успешно', description: 'Задача изменена', color: 'success' });
      // router.push({ name: 'issues-id', params: { id: issueId.value } });
    
    } catch (error) {
      toast.add({ title: 'Ошибка', description: 'Ошибка изменения задачи', color: 'error' });

    } finally {
      upadating.value = false;
    }
  }
</script>

<template>
  <div>
    <UCard>
      <template #title>
        Редактирование задачи
      </template>

      <UForm :schema="updateIssueInputFormSchema"
        :state="newIssue"
        @submit="updateIssue">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <UFormField label="Название" name="title"
            class="w-full">
            <UInput v-model="newIssue.title" class="w-full"/>
          </UFormField>
          
          <div>
            <UFormField label="Статус" name="status"
              class="w-full">
              <USelect v-model="newIssue.status"
                :items="ISSUE_STATUSES"
                value-key="name"
                label-key="text"
                class="w-full" />
            </UFormField> 
          </div>

          <UFormField label="Описание" name="description" class="w-full">
            <UTextarea v-model="newIssue.description" class="w-full"
              autoresize
              :maxrows="10"/>
          </UFormField>
          
          <div class="sm:col-start-1">
            <UButton type="submit"
              label="Сохранить изменения"
              size="xl"
              :disabled="!hasChanges"
              :color="hasChanges ? 'primary' : 'neutral'"
              :loading="upadating" />
          </div>
        </div>
      </UForm>
    </UCard>
  </div>
</template>