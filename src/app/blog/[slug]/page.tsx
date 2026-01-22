// app/blog/[slug]/page.tsx
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import BackgroundPattern from '@/components/ui/BackgroundPattern';
import { Calendar, Clock, ArrowLeft, Share2, Twitter, Linkedin, Facebook } from 'lucide-react';

// Types
interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  publishedAt: string;
  readingTime: number;
  category: string;
  tags: string[];
  author: {
    name: string;
    image?: string;
    bio?: string;
  };
}

// Simuler la récupération des articles
const getPost = async (slug: string): Promise<BlogPost | null> => {
  // TODO: Remplacer par un appel à Sanity
  const posts: Record<string, BlogPost> = {
    'tendances-motion-design-2025': {
      slug: 'tendances-motion-design-2025',
      title: 'Les tendances du motion design en 2025',
      excerpt: 'Découvrez les nouvelles tendances qui façonnent l\'industrie du motion design cette année.',
      content: `
## Introduction

Le motion design évolue constamment, porté par les avancées technologiques et les nouvelles attentes des audiences. En 2025, plusieurs tendances majeures se dessinent.

## 1. L'IA générative au service de la créativité

L'intelligence artificielle n'est plus seulement un outil d'automatisation, elle devient un véritable partenaire créatif. Les outils comme Runway, Midjourney et les nouveaux plugins After Effects permettent de générer des éléments visuels, d'accélérer le compositing et même de créer des animations complètes.

## 2. Le retour du brutalisme numérique

Après des années de design lisse et épuré, on observe un retour vers des esthétiques plus brutes, avec des typographies imposantes, des contrastes forts et des animations saccadées volontaires.

## 3. L'animation 3D accessible à tous

Grâce à des outils comme Spline et des plugins comme Element 3D, la 3D n'est plus réservée aux spécialistes. De plus en plus de motion designers intègrent des éléments 3D dans leurs créations.

## 4. Les micro-interactions sophistiquées

L'attention aux détails est plus importante que jamais. Les micro-interactions sur les interfaces utilisateur deviennent de véritables moments de design, avec des animations fluides et significatives.

## Conclusion

2025 s'annonce comme une année passionnante pour le motion design. L'important est de rester curieux et d'expérimenter avec ces nouvelles possibilités tout en gardant le sens du storytelling au cœur de nos créations.
      `,
      coverImage: '/photos/blog/motion-trends.jpg',
      publishedAt: '2025-01-15',
      readingTime: 5,
      category: 'Tendances',
      tags: ['Motion Design', '2025', 'Tendances', 'IA', '3D'],
      author: {
        name: 'Florent Lefèvre',
        image: '/photos/team/florent.jpg',
        bio: 'Fondateur de Gaïa Motion Design, passionné par la création vidéo et le motion design.',
      },
    },
  };

  return posts[slug] || null;
};

// Générer les métadonnées
export async function generateMetadata({ 
  params 
}: { 
  params: { slug: string } 
}): Promise<Metadata> {
  const post = await getPost(params.slug);

  if (!post) {
    return {
      title: 'Article non trouvé',
    };
  }

  return {
    title: post.title,
    description: post.excerpt,
    keywords: post.tags,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.publishedAt,
      authors: [post.author.name],
      images: post.coverImage ? [post.coverImage] : undefined,
    },
  };
}

// Formater la date
const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
};

export default async function BlogPostPage({ 
  params 
}: { 
  params: { slug: string } 
}) {
  const post = await getPost(params.slug);

  if (!post) {
    notFound();
  }

  const shareUrl = `https://gaia.movie/blog/${post.slug}`;

  return (
    <>
      <BackgroundPattern />
      
      <div className="relative z-20 min-h-screen">
        <Header />
        
        <main className="pt-24">
          <article className="py-16">
            <div className="mx-auto max-w-3xl px-6 lg:px-8">
              {/* Retour */}
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-green-600 transition-colors mb-8"
              >
                <ArrowLeft className="h-4 w-4" />
                Retour au blog
              </Link>

              {/* En-tête */}
              <header className="mb-10">
                {/* Catégorie */}
                <div className="mb-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-green-100 text-green-700">
                    {post.category}
                  </span>
                </div>

                {/* Titre */}
                <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
                  {post.title}
                </h1>

                {/* Métadonnées */}
                <div className="mt-6 flex flex-wrap items-center gap-6 text-sm text-gray-500">
                  <span className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    {formatDate(post.publishedAt)}
                  </span>
                  <span className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    {post.readingTime} min de lecture
                  </span>
                </div>

                {/* Auteur */}
                <div className="mt-8 flex items-center gap-4 border-t border-gray-200 pt-6">
                  {post.author.image && (
                    <Image
                      src={post.author.image}
                      alt={post.author.name}
                      width={48}
                      height={48}
                      className="rounded-full"
                    />
                  )}
                  <div>
                    <p className="font-medium text-gray-900">{post.author.name}</p>
                    {post.author.bio && (
                      <p className="text-sm text-gray-500">{post.author.bio}</p>
                    )}
                  </div>
                </div>
              </header>

              {/* Image de couverture */}
              {post.coverImage && (
                <div className="relative aspect-video mb-10 rounded-2xl overflow-hidden">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              )}

              {/* Contenu */}
              <div 
                className="prose prose-lg prose-green max-w-none"
                dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, '<br />') }}
              />

              {/* Tags */}
              <div className="mt-10 pt-6 border-t border-gray-200">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors cursor-pointer"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Partage */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <Share2 className="h-4 w-4" />
                  Partager cet article
                </h3>
                <div className="flex gap-3">
                  <a
                    href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(post.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-blue-100 hover:text-blue-500 transition-colors"
                    aria-label="Partager sur Twitter"
                  >
                    <Twitter className="h-5 w-5" />
                  </a>
                  <a
                    href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(post.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-blue-100 hover:text-blue-700 transition-colors"
                    aria-label="Partager sur LinkedIn"
                  >
                    <Linkedin className="h-5 w-5" />
                  </a>
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-blue-100 hover:text-blue-600 transition-colors"
                    aria-label="Partager sur Facebook"
                  >
                    <Facebook className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </div>
          </article>

          {/* CTA */}
          <section className="py-16 bg-gray-50">
            <div className="mx-auto max-w-3xl px-6 lg:px-8 text-center">
              <h2 className="text-2xl font-bold text-gray-900">
                Vous avez un projet vidéo ?
              </h2>
              <p className="mt-4 text-gray-600">
                Contactez-moi pour discuter de votre projet et obtenir un devis personnalisé.
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-green-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-green-500 transition-colors"
              >
                Me contacter
              </Link>
            </div>
          </section>
        </main>
        
        <Footer />
      </div>
    </>
  );
}
