import * as repository from '#server/features/issues/repository.ts';

export async function find(...options: Parameters<typeof repository.find>): ReturnType<typeof repository.find>  {
  return await repository.find(...options);
}