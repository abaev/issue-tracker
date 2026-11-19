export type ForbiddenProperties<T> = {
  [P in keyof T]?: never;
};