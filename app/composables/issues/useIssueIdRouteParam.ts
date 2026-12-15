import { issueIdSchema } from '#shared/schemas/issue.schemas.ts';

// Парсит id задачи из параметра URL в число 
export function useIssueIdRouteParam(idRouteParam: MaybeRefOrGetter) {
  const issueId = ref<number | undefined>();

  watch(
    idRouteParam,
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

  return { issueId };
}