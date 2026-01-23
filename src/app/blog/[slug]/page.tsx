// app/blog/[slug]/page.tsx
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import BackgroundPattern from '@/components/ui/BackgroundPattern';
import { Calendar, Clock, ArrowLeft, Share2, Twitter, Linkedin, Facebook, User } from 'lucide-react';
import dbConnect from '@/lib/mongodb';
import ArticleModel from '@/models/Article';

// Revalidate toutes les 60 secondes
export const revalidate = 60;

// Labels des catégories
const CATEGORY_LABELS: Record<string, string> = {
  actualites: 'Actualités',
  tutoriels: 'Tutoriels',
  coulisses: 'Coulisses',
  tendances: 'Tendances',
  techniques: 'Techniques',
  conseils: 'Conseils',
  autre: 'Autre',
};

// Récupérer un article par slug
async function getArticle(slug: string) {
  await dbConnect();

  const article = await ArticleModel.findOne({
    slug,
    active: true,
    status: 'published',
  }).lean();

  if (!article) return null;

  // Incrémenter le compteur de vues (fire and forget)
  ArticleModel.findByIdAndUpdate(article._id, { $inc: { viewCount: 1 } }).exec();

  return {
    _id: article._id.toString(),
    slug: article.slug,
    title: article.title,
    excerpt: article.excerpt || '',
    content: article.content,
    coverImage: article.coverImage || '',
    publishedAt: article.publishedAt?.toISOString() || article.createdAt.toISOString(),
    readingTime: article.readingTime || 1,
    category: article.category,
    author: {
      name: article.author?.name || 'Admin',
      image: article.author?.image || '',
    },
    tags: article.tags || [],
    metaTitle: article.metaTitle || '',
    metaDescription: article.metaDescription || '',
  };
}

// Récupérer les articles connexes
async function getRelatedArticles(slug: string, category: string) {
  await dbConnect();

  const articles = await ArticleModel.find({
    slug: { $ne: slug },
    category,
    active: true,
    status: 'published',
  })
    .sort({ publishedAt: -1 })
    .limit(3)
    .lean();

  return articles.map((article) => ({
    _id: article._id.toString(),
    slug: article.slug,
    title: article.title,
    coverImage: article.coverImage || '',
    readingTime: article.readingTime || 1,
  }));
}

// Générer les métadonnées
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);

  if (!article) {
    return {
      title: 'Article non trouvé',
    };
  }

  return {
    title: article.metaTitle || article.title,
    description: article.metaDescription || article.excerpt,
    keywords: article.tags,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: 'article',
      publishedTime: article.publishedAt,
      authors: [article.author.name],
      images: article.coverImage ? [article.coverImage] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.excerpt,
      images: article.coverImage ? [article.coverImage] : undefined,
    },
  };
}

// Générer les pages statiques pour les articles existants
export async function generateStaticParams() {
  await dbConnect();

  const articles = await ArticleModel.find({
    active: true,
    status: 'published',
  })
    .select('slug')
    .lean();

  return articles.map((article) => ({
    slug: article.slug,
  }));
}

// Formater la date
const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
};

// Convertir le Markdown basique en HTML
const parseContent = (content: string): string => {
  return content
    // Headers
    .replace(/^### (.*$)/gim, '<h3 class="text-xl font-bold text-gray-900 mt-8 mb-4">$1</h3>')
    .replace(/^## (.*$)/gim, '<h2 class="text-2xl font-bold text-gray-900 mt-10 mb-4">$1</h2>')
    .replace(/^# (.*$)/gim, '<h1 class="text-3xl font-bold text-gray-900 mt-10 mb-6">$1</h1>')
    // Bold et italic
    .replace(/\*\*\*(.*?)\*\*\*/g, '<strong><em>$1</em></strong>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    // Links
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-green-600 hover:text-green-700 underline" target="_blank" rel="noopener noreferrer">$1</a>')
    // Lists
    .replace(/^\- (.*$)/gim, '<li class="ml-4">$1</li>')
    .replace(/(<li.*<\/li>)/s, '<ul class="list-disc list-inside my-4 space-y-2">$1</ul>')
    // Paragraphs
    .replace(/\n\n/g, '</p><p class="my-4 text-gray-700 leading-relaxed">')
    .replace(/\n/g, '<br />');
};

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const article = await getArticle(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = await getRelatedArticles(slug, article.category);
  const shareUrl = `https://gmpostprod.com/blog/${article.slug}`;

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
                  <Link
                    href={`/blog?category=${article.category}`}
                    className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-green-100 text-green-700 hover:bg-green-200 transition-colors"
                  >
                    {CATEGORY_LABELS[article.category] || article.category}
                  </Link>
                </div>

                {/* Titre */}
                <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
                  {article.title}
                </h1>

                {/* Extrait */}
                {article.excerpt && (
                  <p className="mt-6 text-xl text-gray-600">{article.excerpt}</p>
                )}

                {/* Métadonnées */}
                <div className="mt-6 flex flex-wrap items-center gap-6 text-sm text-gray-500">
                  <span className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    {formatDate(article.publishedAt)}
                  </span>
                  <span className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    {article.readingTime} min de lecture
                  </span>
                </div>

                {/* Auteur */}
                <div className="mt-8 flex items-center gap-4 border-t border-gray-200 pt-6">
                  {article.author.image ? (
                    <Image
                      src={article.author.image}
                      alt={article.author.name}
                      width={48}
                      height={48}
                      className="rounded-full"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                      <User className="h-6 w-6 text-green-600" />
                    </div>
                  )}
                  <div>
                    <p className="font-medium text-gray-900">{article.author.name}</p>
                    <p className="text-sm text-gray-500">Auteur</p>
                  </div>
                </div>
              </header>

              {/* Image de couverture */}
              {article.coverImage && (
                <div className="relative aspect-video mb-10 rounded-2xl overflow-hidden">
                  <Image
                    src={article.coverImage}
                    alt={article.title}
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              )}

              {/* Contenu */}
              <div
                className="prose prose-lg prose-green max-w-none"
                dangerouslySetInnerHTML={{
                  __html: `<p class="my-4 text-gray-700 leading-relaxed">${parseContent(article.content)}</p>`,
                }}
              />

              {/* Tags */}
              {article.tags.length > 0 && (
                <div className="mt-10 pt-6 border-t border-gray-200">
                  <h3 className="text-sm font-semibold text-gray-900 mb-3">Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {article.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors cursor-pointer"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Partage */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <Share2 className="h-4 w-4" />
                  Partager cet article
                </h3>
                <div className="flex gap-3">
                  <a
                    href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(article.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-blue-100 hover:text-blue-500 transition-colors"
                    aria-label="Partager sur Twitter"
                  >
                    <Twitter className="h-5 w-5" />
                  </a>
                  <a
                    href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(article.title)}`}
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

          {/* Articles connexes */}
          {relatedArticles.length > 0 && (
            <section className="py-16 bg-gray-50">
              <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-8">
                  Articles similaires
                </h2>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                  {relatedArticles.map((related) => (
                    <Link
                      key={related._id}
                      href={`/blog/${related.slug}`}
                      className="group relative flex flex-col overflow-hidden rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow"
                    >
                      <div className="relative aspect-[16/9] overflow-hidden">
                        {related.coverImage ? (
                          <Image
                            src={related.coverImage}
                            alt={related.title}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        ) : (
                          <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-green-600" />
                        )}
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold text-gray-900 group-hover:text-green-600 transition-colors line-clamp-2">
                          {related.title}
                        </h3>
                        <p className="mt-2 text-sm text-gray-500">
                          {related.readingTime} min de lecture
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* CTA */}
          <section className="py-16 bg-green-600">
            <div className="mx-auto max-w-3xl px-6 lg:px-8 text-center">
              <h2 className="text-2xl font-bold text-white">
                Vous avez un projet vidéo ?
              </h2>
              <p className="mt-4 text-green-100">
                Contactez-moi pour discuter de votre projet et obtenir un devis personnalisé.
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-green-600 shadow-sm hover:bg-green-50 transition-colors"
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
