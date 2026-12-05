import type { MaybeRefOrGetterOptions } from '~/types/common.ts';
import { findIssueResponseSchema } from '#shared/schemas/issue.schemas.ts'

export async function useIssuesList(options: MaybeRefOrGetterOptions<FindIssueInput & (ForbiddenProperties<Pagination> | Pagination)>) {
  // Чтобы при каждом вызове useIssuesList() выполнялся useLazyFetch(), а не один для всех
  const key = useId();

  const query = computed(() => ({
    page: toValue(options.page),
    rows: toValue(options.rows),
    search: toValue(options.search)
  }));

  const { data, status, error, refresh, clear } = await useLazyFetch(
    () => `/api/issues/${toValue(options.id) ?? ''}`,
    { 
      key,
      query,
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