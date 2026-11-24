<!-- Список задач -->
 
<script setup lang="ts">
  import { findIssueInputSchema } from '#shared/schemas/issue.schemas.ts';
  import { createPaginationSchema } from '#shared/schemas/pagination.schemas.ts';

  const config = useRuntimeConfig();

  definePageMeta({
    name: 'issues'
  });

  const route = useRoute();

  const search = ref<string | undefined>();
  const status = ref<IssueStatus | undefined>();
  const page = ref(1);
  const rows = ref(config.public.issues.pagination.rows);

  watch(
    () => route.query,

    newValue => {
      const parsedFindParams = findIssueInputSchema.safeParse(newValue);
      const parsedPaginationParams = createPaginationSchema(config.public.pagination.maxRows).safeParse({
        page: Number(newValue.page ?? 1),
        rows: Number(newValue.rows ?? config.public.issues.pagination.rows)
      });

      const routeParamsError = parsedFindParams.error || parsedPaginationParams.error;
  
      if(routeParamsError) {
        throw createError(
          appErrorOptions({
            cause: routeParamsError,
            data: {
              code: 'INVALID_ROUTE_PARAM',
              details: schemaErrors(routeParamsError)
            }
          })
        );
      }

      search.value = parsedFindParams.data.search;
      status.value = parsedFindParams.data.status;
      page.value = parsedPaginationParams.data.page;
      rows.value = parsedPaginationParams.data.rows;
    },

    { immediate: true }
  );
</script>

<template>
  <div>
    Список задач
    <IssuesList :search="search"
      :status="status"
      :page="page"
      :rows="rows" />

    <button @click="$router.push({ query: { ...route.query, search: 'Шаг' } })">Debug</button>{{ search }}
  </div>
</template>