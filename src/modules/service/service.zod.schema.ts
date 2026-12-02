import z from 'zod';

export const serviceSchema = z.object({
  avatarUrl: z.string().optional(),

  name: z
    .string('Nome é obrigatório')
    .trim()
    .min(3, 'Nome deve ter um mínimo de 3 caracteres.')
    .max(100, 'Nome pode conter um máximo de 100 caracteres.'),

  status: z.enum(['Ativo', 'Inativo']).default('Ativo'),
});
