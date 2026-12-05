<script setup lang="ts">

</script>

<template>
  <UApp>
    <UMain class="flex flex-col">
      <UContainer :max-width="{ default: 'xl', sm: 'full' }"
        class="flex flex-col flex-1 py-4">
        <NuxtPage />
      </UContainer>
    </UMain>
    
    <IssuesFooter />
  </UApp>
</template>
