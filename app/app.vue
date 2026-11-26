<template>
  <UApp>
    <UMain>
      <UContainer :max-width="{ default: 'xl', sm: 'full' }"
        class="pt-4">
        <NuxtLoadingIndicator />
        <NuxtPage />
      </UContainer>
    </UMain>
  </UApp>
</template>
