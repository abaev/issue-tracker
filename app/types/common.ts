export type MaybeRefOrGetterOptions<T> = {
  [K in keyof T]: MaybeRefOrGetter<T[K]>
};