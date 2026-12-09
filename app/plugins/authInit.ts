export default defineNuxtPlugin(async (nuxtApp) => {
  if(import.meta.server || !nuxtApp.payload.serverRendered) {
    // Выполнится только на сервере, если включен SSR, выполнится только на клиенте, если без SSR
    const { getUser } = useAuth();
    await getUser();
  }
});