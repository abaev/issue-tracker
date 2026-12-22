import type { MaybeRefOrGetterOptions } from '~/types/common.ts';
import { findCommentResponseSchema } from '#shared/schemas/comment.schemas.ts'

export async function useCommentsList(options: MaybeRefOrGetterOptions<FindCommentInput & (ForbiddenProperties<Pagination> | Pagination)>) {
  // Чтобы при каждом вызове выполнялся useAppFetch(), а не один для всех
  const instanceKey = useId();
  const id = computed(() => toValue(options.id));

  // Явный key заменяет автоматически генерируемый ключ, в который Nuxt включает URL.
  // Поэтому изменение URL само по себе уже не меняет ключ запроса, поэтому делаем так,
  // чтобы при изменении id задачи отправлялся новый запрос
  const key = computed(() => `${instanceKey}-${id.value ?? ''}`);

  const query = computed(() => ({
    page: toValue(options.page),
    rows: toValue(options.rows),
    issueId: toValue(options.issueId)
  }));

  const { data, status, error, refresh, clear } = await useAppFetch(
    () => `/api/issues/comments/${id.value ?? ''}`,
    { 
      key,
      query,
      lazy: true,
      transform: (data) => {
        const parsed = findCommentResponseSchema.safeParse(data);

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

  const comments = computed(() => data.value?.comments ?? []);
  const total = computed(() => data.value?.total ?? 0);

  return { comments, total, status, error, refresh, clear };
}