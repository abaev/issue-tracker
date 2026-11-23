<!-- Список задач -->
 
<script setup lang="ts">
  import { findIssueInputSchema } from '#shared/schemas/issue.schemas.ts';
  // import { paginationSchema } from '#shared/schemas/pagination.schemas.ts';

  const config = useRuntimeConfig();

  definePageMeta({
    name: 'issues'
  });

  const route = useRoute();

  const search = computed(() => route.query.search);
  const status = computed(() => route.query.status);
  const page = computed(() => Number(route.query.page ?? 1));
  const rows = computed(() => Number(route.query.rows ?? config.public.issues.pagination.rows));

  const parsedFindParams = findIssueInputSchema.safeParse({ search, status });
  // const parsedPaginationParams = paginationSchema.safeParse({ page, rows });

  const routeParamsError = parsedFindParams.error/*  || parsedPaginationParams.error */;
  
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
</script>

<template>
  <div>
    Список задач
    <IssuesList :page="page"
      :rows="rows"/>
  </div>
</template>