<script setup lang="ts">
  import type { NavigationMenuItem } from '@nuxt/ui';

  const route = useRoute();
  const isMobile = useIsMobile();
  const { user } = useAuth();

  const items = computed<NavigationMenuItem[]>(() => {
    const issuesItem = {
      label: 'Задачи',
      icon: 'i-lucide-list-todo',
      active: route.name === 'issues',
      to: { name: 'issues' }
    };

    if(user.value) {
      return [
        {
          label: 'Выход',
          icon: 'i-lucide-door-open',
          active: route.name === 'auth-logout',
          to: { name: 'auth-logout' }
        },
        issuesItem,
        {
          label: 'Создать задачу',
          icon: 'i-lucide-plus',
          active: route.name === 'issues-create',
          to: { name: 'issues-create' }
        }
      ]
    }

    return [
      {
        label: 'Регистрация / Вход',
        icon: 'i-lucide-user',
        active: route.name === 'auth-register' || route.name === 'auth-login',
        to: { name: 'auth-login' }
      },
      issuesItem
    ]
  });
</script>

<template>
  <!-- :ui="{ container: 'py-0' }" - иначе div, оборачивающий слот слишком высокий
  на мобльном (для него устанвливается py-8) и футер в итоге уезжает вниз -->
  <UFooter :ui="{
      root: 'fixed inset-x-0 bottom-0 z-50 bg-default border-t border-default',
      container: 'py-0',
      left: 'hidden',
      right: 'hidden',
      center: 'mt-0 w-full'
    }">
    <div class="flex flex-1 justify-between items-center">
      <div>
        <div v-if="user"
          class="flex items-center pt-2 lg:pt-0">
          <UIcon name="i-lucide-user" class="size-3 mr-1" />
          <span class="text-xs">{{ user.name }}</span>  
        </div>

        <UNavigationMenu :items="items" 
          :collapsed="isMobile"
          :ui="isMobile
            ? {
                link: 'flex-col gap-1',
                linkLabel: 'block text-[10px]/3 text-center'
              }
            : undefined" />
      </div>
      
      <div class="items-center">
        <UColorModeButton />

        <UButton icon="i-simple-icons-github"
          size="md" color="neutral" variant="ghost" class="ml-4"
          href="https://github.com/abaev/issue-tracker" />
      </div>  
    </div>
  </UFooter>
</template>