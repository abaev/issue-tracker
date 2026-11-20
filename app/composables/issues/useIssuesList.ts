import type { MaybeRefOrGetterOptions } from '~/types/common.ts';

export function useIssuesList(options: MaybeRefOrGetterOptions<FindIssueInput & (ForbiddenProperties<Pagination> | Pagination)>) {
  const { data, status, error, refresh, clear } = useFetch(() => `/api/issues/${toValue(options.id) ?? ''}`);

  return { data, status, error, refresh, clear };
}