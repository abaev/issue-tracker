
<script setup lang="ts">
  definePageMeta({
    middleware: ['protected']
  });

  const toast = useAppToast();
  const logouting = ref<boolean>(false);
  const router = useRouter();

  const { logout } = useAuth();

  async function logoutUser() {
    logouting.value = true;

    try {
      await logout();

      router.replace({ name: 'auth-login'});

    } catch (error) {
      toast.add({ title: 'Ошибка', description: 'Ошибка выхода', color: 'error' });

    } finally {
      logouting.value = false;
    }
  }

  function cancel() {
    if(window.history.length > 1) {
      router.back();
    
    } else router.push({ name: 'issues' });
  }
</script>

<template>
  <CenteredContainer>
    <UCard>
      <template #title>
        Выход
      </template>

      <div class="mb-4">Точно выйти?</div>
      
      <div class="grid grid-cols-2 gap-4">
        <UButton label="Отмена"
          size="xl"
          block
          variant="outline"
          @click="cancel" />

        <UButton label="Выйти"
          size="xl"
          block
          :loading="logouting"
          @click="logoutUser" />
      </div>
    </UCard>
  </CenteredContainer>
</template>
