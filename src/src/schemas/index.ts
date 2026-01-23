// schemas/index.ts
import { z } from 'zod';

/**
 * Schéma pour la création d'une vidéo
 */
export const createVideoSchema = z.object({
  title: z
    .string()
    .min(1, 'Le titre est requis')
    .max(200, 'Le titre ne peut pas dépasser 200 caractères')
    .trim(),
  description: z
    .string()
    .max(2000, 'La description ne peut pas dépasser 2000 caractères')
    .trim()
    .optional(),
  videoUrl: z
    .string()
    .url('URL de vidéo invalide')
    .trim(),
  thumbnailUrl: z
    .string()
    .url('URL de miniature invalide')
    .trim()
    .optional()
    .or(z.literal('')),
  category: z
    .string()
    .max(100, 'La catégorie ne peut pas dépasser 100 caractères')
    .trim()
    .optional(),
  tags: z
    .array(z.string().trim())
    .max(20, 'Maximum 20 tags autorisés')
    .optional(),
  active: z.boolean().default(true),
});

export type CreateVideoInput = z.infer<typeof createVideoSchema>;

/**
 * Schéma pour la mise à jour d'une vidéo
 */
export const updateVideoSchema = createVideoSchema.partial();

export type UpdateVideoInput = z.infer<typeof updateVideoSchema>;

/**
 * Schéma pour le formulaire de contact
 */
export const contactFormSchema = z.object({
  name: z
    .string()
    .min(2, 'Le nom doit contenir au moins 2 caractères')
    .max(100, 'Le nom ne peut pas dépasser 100 caractères')
    .trim(),
  email: z
    .string()
    .email('Adresse email invalide')
    .trim()
    .toLowerCase(),
  phone: z
    .string()
    .regex(/^[\d\s\-\+\(\)]*$/, 'Numéro de téléphone invalide')
    .optional()
    .or(z.literal('')),
  subject: z
    .string()
    .max(200, 'Le sujet ne peut pas dépasser 200 caractères')
    .optional(),
  message: z
    .string()
    .min(10, 'Le message doit contenir au moins 10 caractères')
    .max(5000, 'Le message ne peut pas dépasser 5000 caractères')
    .trim(),
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;

/**
 * Schéma pour l'inscription utilisateur
 */
export const registerUserSchema = z.object({
  name: z
    .string()
    .min(2, 'Le nom doit contenir au moins 2 caractères')
    .max(100, 'Le nom ne peut pas dépasser 100 caractères')
    .trim(),
  email: z
    .string()
    .email('Adresse email invalide')
    .trim()
    .toLowerCase(),
  password: z
    .string()
    .min(8, 'Le mot de passe doit contenir au moins 8 caractères')
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      'Le mot de passe doit contenir au moins une majuscule, une minuscule et un chiffre'
    ),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Les mots de passe ne correspondent pas',
  path: ['confirmPassword'],
});

export type RegisterUserInput = z.infer<typeof registerUserSchema>;

/**
 * Schéma pour la connexion
 */
export const loginSchema = z.object({
  email: z
    .string()
    .email('Adresse email invalide')
    .trim()
    .toLowerCase(),
  password: z
    .string()
    .min(1, 'Le mot de passe est requis'),
});

export type LoginInput = z.infer<typeof loginSchema>;

/**
 * Schéma pour les paramètres de requête de liste
 */
export const listQuerySchema = z.object({
  page: z.coerce.number().positive().default(1),
  limit: z.coerce.number().positive().max(100).default(20),
  sort: z.enum(['createdAt', 'updatedAt', 'title', 'viewCount']).default('createdAt'),
  order: z.enum(['asc', 'desc']).default('desc'),
  search: z.string().optional(),
  category: z.string().optional(),
  active: z.coerce.boolean().optional(),
});

export type ListQueryParams = z.infer<typeof listQuerySchema>;

/**
 * Schéma pour un article de blog
 */
export const blogPostSchema = z.object({
  title: z
    .string()
    .min(1, 'Le titre est requis')
    .max(200, 'Le titre ne peut pas dépasser 200 caractères'),
  slug: z
    .string()
    .min(1, 'Le slug est requis')
    .regex(/^[a-z0-9-]+$/, 'Le slug ne peut contenir que des lettres minuscules, chiffres et tirets'),
  excerpt: z
    .string()
    .max(500, 'L\'extrait ne peut pas dépasser 500 caractères')
    .optional(),
  content: z.string().min(1, 'Le contenu est requis'),
  coverImage: z.string().url().optional(),
  category: z.string().optional(),
  tags: z.array(z.string()).max(10).optional(),
  published: z.boolean().default(false),
});

export type BlogPostInput = z.infer<typeof blogPostSchema>;

/**
 * Helper pour valider et parser des données
 */
export function validateData<T>(
  schema: z.ZodSchema<T>,
  data: unknown
): { success: true; data: T } | { success: false; errors: z.ZodError['errors'] } {
  const result = schema.safeParse(data);
  
  if (result.success) {
    return { success: true, data: result.data };
  }
  
  return { success: false, errors: result.error.errors };
}
