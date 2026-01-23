'use client'

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

interface BlogPost {
  _id?: string;
  slug: string;
  title: string;
  excerpt: string;
  coverImage?: string;
  publishedAt: string;
  readingTime: number;
  category: string;
  author: {
    name: string;
    image?: string;
  };
}

// Mapping des catégories pour l'affichage
const categoryLabels: Record<string, string> = {
  actualites: 'Actualités',
  tutoriels: 'Tutoriels',
  coulisses: 'Coulisses',
  tendances: 'Tendances',
  techniques: 'Techniques',
  conseils: 'Conseils',
  autre: 'Autre',
};

// Formater la date en français
const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
};

// Composant carte d'article
const BlogCard = ({ post, featured = false }: { post: BlogPost; featured?: boolean }) => {
  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-2xl bg-white/80 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 hover:bg-white/90 ${
        featured ? 'lg:flex-row' : ''
      }`}
    >
      {/* Image */}
      <div className={`relative overflow-hidden ${featured ? 'lg:w-1/2' : 'aspect-[16/9]'}`}>
        {post.coverImage ? (
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes={featured ? '50vw' : '(max-width: 768px) 100vw, 33vw'}
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-green-600" />
        )}
        
        {/* Badge catégorie */}
        <div className="absolute top-4 left-4">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-white/90 text-green-700 backdrop-blur-sm">
            {categoryLabels[post.category] || post.category}
          </span>
        </div>
      </div>

      {/* Contenu */}
      <div className={`flex flex-1 flex-col justify-between p-6 ${featured ? 'lg:w-1/2' : ''}`}>
        <div className="flex-1">
          {/* Métadonnées */}
          <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {formatDate(post.publishedAt)}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {post.readingTime} min
            </span>
          </div>

          {/* Titre */}
          <h3 className={`font-bold text-gray-900 group-hover:text-green-600 transition-colors ${
            featured ? 'text-2xl lg:text-3xl' : 'text-xl'
          }`}>
            <Link href={`/blog/${post.slug}`}>
              <span className="absolute inset-0" />
              {post.title}
            </Link>
          </h3>

          {/* Extrait */}
          <p className={`mt-3 text-gray-600 line-clamp-3 ${featured ? 'text-lg' : ''}`}>
            {post.excerpt}
          </p>
        </div>

        {/* Auteur */}
        <div className="mt-6 flex items-center gap-3">
          {post.author.image && (
            <Image
              src={post.author.image}
              alt={post.author.name}
              width={40}
              height={40}
              className="rounded-full"
            />
          )}
          <span className="text-sm font-medium text-gray-900">{post.author.name}</span>
        </div>
      </div>
    </article>
  );
};

export default function BlogSection() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Récupérer les articles depuis l'API MongoDB
  useEffect(() => {
    const fetchPosts = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch('/api/articles?limit=4&sortBy=publishedAt&sortOrder=desc');
        const data = await response.json();
        
        if (data.success && data.data) {
          setPosts(data.data);
        } else {
          setError('Erreur lors du chargement des articles');
        }
      } catch (err) {
        console.error('Erreur lors de la récupération des articles:', err);
        setError('Impossible de charger les articles');
      } finally {
        setIsLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const [featuredPost, ...otherPosts] = posts;

  return (
    <section className="py-16 sm:py-24 bg-transparent">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* En-tête */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-green-800 sm:text-4xl">
            Mon blog (Tutoriels & Astuces)
          </h2>
          <p className="mt-4 text-lg leading-8 text-gray-600">
            Conseils, tutoriels et actualités du monde de la création vidéo.
          </p>
        </div>

        {/* Grille d'articles */}
        {isLoading ? (
          <div className="mt-12 flex justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-green-600 border-t-transparent" />
          </div>
        ) : error ? (
          <div className="mt-12 text-center text-red-500">
            {error}
          </div>
        ) : posts.length > 0 ? (
          <div className="mt-12 space-y-12">
            {/* Article mis en avant */}
            {featuredPost && (
              <BlogCard post={featuredPost} featured />
            )}

            {/* Autres articles */}
            {otherPosts.length > 0 && (
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {otherPosts.map((post) => (
                  <BlogCard key={post.slug} post={post} />
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="mt-12 text-center text-gray-500">
            Aucun article disponible pour le moment.
          </div>
        )}

        {/* Lien vers tous les articles */}
        <div className="mt-12 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-green-600 font-semibold hover:text-green-500 transition-colors"
          >
            Voir tous les articles
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}