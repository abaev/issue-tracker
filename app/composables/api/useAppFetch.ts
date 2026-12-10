import { appendResponseHeader } from 'h3';

export const useAppFetch = createUseFetch((callerOptions) => {
  const event = import.meta.server ? useRequestEvent() : undefined;
  const originalOnResponse = callerOptions.onResponse;

  return {
    onResponse(ctx: any) {
      if(import.meta.server && event) {
        // Во время SSR при запросе к внутреннему Nuxt API (/api/issues) устанавливает куки
        // в действительный SSR запрос из ответа обработчика API (defineEventHandler)
        const setCookieHeaders: string[] =
          typeof ctx.response.headers.getSetCookie === 'function'
            ? ctx.response.headers.getSetCookie()
            : Array.from<[string, string]>(ctx.response.headers.entries())
                .filter(([k]) => k.toLowerCase() === 'set-cookie')
                .map(([, v]) => v);

        for (const setCookie of setCookieHeaders) {
          appendResponseHeader(event, 'set-cookie', setCookie);
        }
      }

      if(originalOnResponse) {
        if(Array.isArray(originalOnResponse)) {
          for (const hook of originalOnResponse) {
            hook(ctx);
          }

        } else if(typeof originalOnResponse === 'function') {
          return originalOnResponse(ctx);
        }
      }
    }
  };
});
