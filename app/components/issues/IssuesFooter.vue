<script setup lang="ts">
  const route = useRoute();

  const isMobile = useIsMobile();
</script>

<template>
  <!-- :ui="{ container: 'py-0', left: 'mt-0' }" - иначе div, оборачивающий слот слишком высокий
  на мобльном (для него устанвливается py-8) и футер в итоге уезжает вниз -->
  <UFooter :ui="{ container: 'py-0', left: 'mt-0' }">
    <template #left>
      <UButton v-if="route.name === 'issues'"
        label="Создать задачу"
        size="xl"
        :block="isMobile"
        :to="{ name: 'issues-create' }" />

      <UButton v-if="route.name === 'issues-create' || route.name === 'issues-id'"
        label="Список задач"
        size="xl"
        color="neutral"
        variant="outline"
        :block="isMobile"
        :to="{ name: 'issues' }" />
    </template>
  </UFooter>
</template>