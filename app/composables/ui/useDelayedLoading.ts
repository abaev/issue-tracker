// Задержка перед отображением состояния загрузки на delay мс
export function useDelayedLoading(value: MaybeRefOrGetter<boolean>, delay?: number) {
  const config = useRuntimeConfig();
  const loading = ref<boolean>(false);
  let timoutID: ReturnType<typeof setTimeout> | null = null;
  
  watch(
    () => toValue(value),
    (newValue) => {
      if(newValue) {
        if(timoutID) clearTimeout(timoutID);

        timoutID = setTimeout(
          () => loading.value = true,
          delay ?? config.public.ui.loadingDelay
        );
      
      } else {
        loading.value = false;
        if(timoutID) clearTimeout(timoutID);
      }
    },
    { immediate: true }
  );

  return { loading };
}