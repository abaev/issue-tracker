<script setup lang="ts">

</script>

<template>
  <UApp>
    <UMain>
      <UContainer :max-width="{ default: 'xl', sm: 'full' }"
        class="py-4">
        <NuxtLoadingIndicator />
        <NuxtPage />
      </UContainer>
    </UMain>
    
    <IssuesFooter />
  </UApp>
</template>
