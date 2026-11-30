export function useAppToast() {
  const toast = useToast();

  type Color = 'success' | 'warning' | 'error';

  type ShowToastOptions = Parameters<typeof toast.add>[0] & {
    title: string,
    color: Color
  };

  function add(options: ShowToastOptions) {
    const textColorClass: Record<Color, string> = {
      success: 'text-success',
      warning: 'text-warning',
      error: 'text-error'
    };

    const addOptions = {
      ...options,
      title: h(
        'span',
        // Цвет заголовока для успеха, предупреждения и ошибки
        { class: `${textColorClass[options.color]}` },
        [options.title])
    };

    // Для ошибки тост не будет исчезать после duration
    if(options.color === 'error' && addOptions.duration === undefined) addOptions.duration = 0;

    return toast.add(addOptions);
  }

  return { ...toast, add };
}