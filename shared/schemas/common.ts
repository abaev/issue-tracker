import { z } from 'zod';

export const dateFromJsonSchema = z.iso.datetime({ error: 'Должно быть ISO-строкой с датой' }).transform(value => new Date(value));