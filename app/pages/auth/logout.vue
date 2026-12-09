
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
</script>

<template>
  <CenteredContainer>
    <UCard>
      <template #title>
        Выход
      </template>

      <div class="mb-4">Точно выйти?</div>

      <UButton label="Выйти"
        size="xl"
        block
        :loading="logouting"
        @click="logoutUser" />
    </UCard>
  </CenteredContainer>
</template>
