<!-- Просмотр задачи -->

<script setup lang="ts">
  import { issueIdSchema } from '#shared/schemas/issue.schemas.ts';

  definePageMeta({
    props: true
  });
  
  const props = defineProps<{ id: string }>();

  const parsed = issueIdSchema.safeParse(Number(props.id));

  if(parsed.error) {
    // Невалидный id задачи в URL
    throw createError(
      appErrorOptions({
        name: 'InvalidRouteParam',
        cause: parsed.error,
        data: {
          code: 'INVALID_ROUTE_PARAM',
          details: schemaErrors(parsed.error)
        },
        message: 'Некорректный id задачи'
      })
    );
  }

  const issueId = parsed.data;
</script>

<template>
  <div>
    Просмотр задачи {{ issueId }}
  </div>
</template>