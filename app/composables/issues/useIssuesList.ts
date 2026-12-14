import type { MaybeRefOrGetterOptions } from '~/types/common.ts';
import { findIssueResponseSchema } from '#shared/schemas/issue.schemas.ts'

export async function useIssuesList(options: MaybeRefOrGetterOptions<FindIssueInput & (ForbiddenProperties<Pagination> | Pagination)>) {
  // Чтобы при каждом вызове useIssuesList() выполнялся useAppFetch(), а не один для всех
  const instanceKey = useId();
  const issueId = computed(() => toValue(options.id));

  // Явный key заменяет автоматически генерируемый ключ, в который Nuxt включает URL.
  // Поэтому изменение URL само по себе уже не меняет ключ запроса, поэтому делаем так,
  // чтобы при изменении id задачи отправлялся новый запрос
  const key = computed(() => `${instanceKey}-${issueId.value ?? ''}`);

  const query = computed(() => ({
    userId: toValue(options.userId),
    page: toValue(options.page),
    rows: toValue(options.rows),
    search: toValue(options.search),
    status: toValue(options.status)
  }));

  const { data, status, error, refresh, clear } = await useAppFetch(
    () => `/api/issues/${issueId.value ?? ''}`,
    { 
      key,
      query,
      lazy: true,
      transform: (data) => {
        const parsed = findIssueResponseSchema.safeParse(data);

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
        
        return parsed.data
      }
    }
  );

  const issues = computed(() => data.value?.issues ?? []);
  const total = computed(() => data.value?.total ?? 0);

  return { issues, total, status, error, refresh, clear };
}