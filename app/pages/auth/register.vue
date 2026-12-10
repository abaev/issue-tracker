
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
  const registering = ref<boolean>(false);
  const showPassword = ref<boolean>(false);
  const { register } = useAuth();

  async function registerUser(event: FormSubmitEvent<UserAuthInput>) {
    registering.value = true;

    try {
      await register(event.data);

      toast.add({ title: 'Успешно', description: 'Успешная регистрация', color: 'success' });
    
    } catch (error) {
      let description = 'Ошибка регистрации';
      
      if(hasErrorCode(error, 'CREATE_USER_EXIST')) description = 'Поьзователь с таким именем уже существует';

      toast.add({ title: 'Ошибка', description, color: 'error' });

    } finally {
      registering.value = false;
    }
  }
</script>

<template>
  <CenteredContainer>
    <UCard>
      <template #title>
        Регистрация
      </template>

      <UForm :schema="userAuthInputSchema"
        :state="userAuthInput"
        @submit="registerUser">
        <div class="flex flex-col gap-4">
          <UFormField label="Имя пользователя" name="name" required
            class="w-full">
            <UInput v-model="userAuthInput.name" class="w-full"/>
          </UFormField>

          <UFormField label="Пароль" name="password" required
            class="w-full"
            help="Не менее 8 символов">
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
            label="Зерегистрировать"
            size="xl"
            block
            :loading="registering" />
          
          <UButton label="Вход"
            size="sm"
            color="neutral"
            variant="ghost"
            block
            :to="{ name: 'auth-login' }" />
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