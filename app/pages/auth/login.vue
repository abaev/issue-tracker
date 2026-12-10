
<script setup lang="ts">
  import type { FormSubmitEvent } from '@nuxt/ui';
  import { userAuthInputSchema } from '#shared/schemas/user.schema.ts';

  definePageMeta({
    middleware: ['guest']
  });

  const userAuthInput = reactive<UserAuthInput>({
    name: '',
    password: ''
  });

  const toast = useAppToast();
  const loggingIn = ref<boolean>(false);
  const showPassword = ref<boolean>(false);
  const router = useRouter();
  const { login } = useAuth();

  async function loginUser(event: FormSubmitEvent<UserAuthInput>) {
    loggingIn.value = true;

    try {
      await login(event.data);

      router.push({ name: 'issues' });
    
    } catch (error) {
      toast.add({ title: 'Ошибка', description: 'Ошибка входа', color: 'error' });

    } finally {
      loggingIn.value = false;
    }
  }
</script>

<template>
  <CenteredContainer>
    <UCard>
      <template #title>
        Вход
      </template>

      <UForm :schema="userAuthInputSchema"
        :state="userAuthInput"
        @submit="loginUser">
        <div class="flex flex-col gap-4">
          <UFormField label="Имя пользователя" name="name" required
            class="w-full">
            <UInput v-model="userAuthInput.name" class="w-full"/>
          </UFormField>

          <UFormField label="Пароль" name="password" required
            class="w-full">
            <UInput v-model="userAuthInput.password" class="w-full"
              :type="showPassword ? 'text' : 'password'"
              :ui="{ trailing: 'pe-1' }">
              <template #trailing>
                <UButton color="neutral"
                  variant="link"
                  size="sm"
                  :icon="showPassword ? 'i-lucide-eye-off' : 'i-lucide-eye'"
                  @click="showPassword = !showPassword" />
              </template>
            </UInput>
          </UFormField>

          <UButton type="submit"
            label="Войти"
            size="xl"
            block
            :loading="loggingIn" />

          <UButton label="Регистрация"
            size="sm"
            color="neutral"
            variant="ghost"
            block
            :to="{ name: 'auth-register' }" />
        </div>
      </UForm>
    </UCard>
  </CenteredContainer>
</template>

<style>
  /* Hide the password reveal button in Edge */
  ::-ms-reveal {
      display: none;
  }
</style>