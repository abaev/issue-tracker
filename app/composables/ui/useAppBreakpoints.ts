import { breakpointsTailwind, useBreakpoints } from '@vueuse/core';

export function useAppBreakpoints() {
  return useBreakpoints(breakpointsTailwind, {
    ssrWidth: 768 // Во время SSR будет считаться что экран 768px
  });
}

export function useIsMobile() {
  return useAppBreakpoints().smaller('sm');
}
