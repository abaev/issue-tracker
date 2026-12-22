<script setup lang="ts">

</script>

<template>
  <UApp>
    <UMain class="flex flex-col pb-24">
      <UContainer :max-width="{ default: 'xl', sm: 'full' }"
        class="flex flex-col flex-1 py-4">
        <NuxtPage />
      </UContainer>
    </UMain>
    
    <Footer />
  </UApp>
</template>
