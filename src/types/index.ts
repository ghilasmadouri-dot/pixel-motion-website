// types/index.ts

/**
 * Types pour les réponses API
 */
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: Array<{
    path: (string | number)[];
    message: string;
  }>;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

/**
 * Types pour les vidéos
 */
export interface Video {
  id: string;
  title: string;
  description: string;
  videoUrl?: string;
  youtubeId?: string;
  category: string;
  isYouTube?: boolean;
  thumbnailUrl?: string;
  tags?: string[];
  active: boolean;
  viewCount?: number;
  createdAt: string;
  updatedAt: string;
}

export interface VideoFilters {
  category?: string;
  search?: string;
  active?: boolean;
  page?: number;
  limit?: number;
}

/**
 * Types pour les utilisateurs
 */
export type UserRole = 'user' | 'admin' | 'editor';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  isActive: boolean;
  lastLogin?: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * Types pour les articles de blog
 */
export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string; // Contenu HTML ou Markdown
  coverImage?: string;
  author: {
    name: string;
    image?: string;
  };
  categories: string[];
  publishedAt: string;
  updatedAt: string;
}

/**
 * Types pour le formulaire de contact
 */
export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
}

export interface ContactFormStatus {
  type: 'idle' | 'loading' | 'success' | 'error';
  message: string;
}

/**
 * Types pour la navigation
 */
export interface NavItem {
  name: string;
  href: string;
  icon?: React.ComponentType<{ className?: string }>;
  children?: NavItem[];
}

/**
 * Types pour les animations
 */
export type AnimationType = 'fade' | 'slide' | 'zoom' | 'flip' | 'bounce';
export type AnimationDirection = 'up' | 'down' | 'left' | 'right';

export interface AnimationConfig {
  type: AnimationType;
  direction?: AnimationDirection;
  delay?: number;
  duration?: number;
}

/**
 * Types pour les métadonnées SEO
 */
export interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string[];
  image?: string;
  url?: string;
  type?: 'website' | 'article' | 'video';
}

/**
 * Types utilitaires
 */
export type Nullable<T> = T | null;
export type Optional<T> = T | undefined;
export type AsyncFunction<T = void> = () => Promise<T>;
