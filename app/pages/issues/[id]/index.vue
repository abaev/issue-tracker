<!-- Просмотр задачи -->

<script setup lang="ts">
  import { issueIdSchema } from '#shared/schemas/issue.schemas.ts';
  import { APP_ERROR_OPTIONS } from '~/errors/errors.ts';

  definePageMeta({
    props: true
  });
  
  const props = defineProps<{ id: string }>();

  const parsed = issueIdSchema.safeParse(Number(props.id));

  if(parsed.error) {
    // Невалидный id задачи в URL
    throw createError({
      ...APP_ERROR_OPTIONS.invalidRouteParamError,
      cause: parsed.error,
      data: schemaErrors(parsed.error),
      message: 'Некорректный id задачи'
    });
  }

  const issueId = parsed.data;
</script>

<template>
  <div>
    Просмотр задачи {{ issueId }}
  </div>
</template>