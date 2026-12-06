import { z } from 'zod';

const Color = { Red: 'red' } as const;

export const schema = z.object({
  age: z.number().int(),
  color: z.nativeEnum(Color),
  items: z.array(z.string()).min(1),
  nickname: z.string().optional().nullable()
});

export const isValid = (value: unknown) => schema.safeParse(value).success;
