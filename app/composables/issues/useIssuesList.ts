import type { MaybeRefOrGetterOptions } from '~/types/common.ts';
import { findIssueResponseSchema } from '#shared/schemas/issue.schemas.ts'

export function useIssuesList(options: MaybeRefOrGetterOptions<FindIssueInput & (ForbiddenProperties<Pagination> | Pagination)>) {
  const key = useId();

  const { data, status, error, refresh, clear } = useFetch(
    () => `/api/issues/${toValue(options.id) ?? ''}`,
    { 
      key,
      query: {
        page: toValue(options.page),
        rows: toValue(options.rows),
        search: toValue(options.search)
      },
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