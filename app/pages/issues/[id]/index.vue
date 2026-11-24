<!-- Просмотр задачи -->

<script setup lang="ts">
  import { issueIdSchema } from '#shared/schemas/issue.schemas.ts';

  definePageMeta({
    props: true
  });
  
  const props = defineProps<{ id: string }>();
  const issueId = ref<number | undefined>();

  watch(
    () => props.id,
    
    newValue => {
      const parsed = issueIdSchema.safeParse(Number(props.id));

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
</script>

<template>
  <div>
    Просмотр задачи {{ issueId }}

    <IssuesList :id="issueId"
      :page="1"
      :rows="1" />
  </div>
</template>