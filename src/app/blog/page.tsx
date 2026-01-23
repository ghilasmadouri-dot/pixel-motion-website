// app/blog/page.tsx
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import BackgroundPattern from '@/components/ui/BackgroundPattern';
import { Calendar, Clock, ArrowRight, FileText } from 'lucide-react';
import dbConnect from '@/lib/mongodb';
import ArticleModel from '@/models/Article';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Conseils, tutoriels et actualités sur le motion design, le montage vidéo et les effets spéciaux.',
  keywords: [
    'blog motion design',
    'tutoriels vidéo',
    'conseils montage',
    'astuces After Effects',
    'formation vidéo',
  ],
};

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

// Récupérer les articles depuis MongoDB
async function getArticles(category?: string) {
  await dbConnect();

  const query: Record<string, unknown> = {
    active: true,
    status: 'published',
  };

  if (category && category !== 'all') {
    query.category = category;
  }

  const articles = await ArticleModel.find(query)
    .sort({ publishedAt: -1 })
    .limit(20)
    .lean();

  // Sérialiser pour Next.js
  return articles.map((article) => ({
    _id: article._id.toString(),
    slug: article.slug,
    title: article.title,
    excerpt: article.excerpt || '',
    coverImage: article.coverImage || '',
    publishedAt: article.publishedAt?.toISOString() || article.createdAt.toISOString(),
    readingTime: article.readingTime || 1,
    category: article.category,
    author: {
      name: article.author?.name || 'Admin',
      image: article.author?.image || '',
    },
    tags: article.tags || [],
  }));
}

// Récupérer les catégories avec le nombre d'articles
async function getCategories() {
  await dbConnect();

  const categories = await ArticleModel.aggregate([
    { $match: { active: true, status: 'published' } },
    { $group: { _id: '$category', count: { $sum: 1 } } },
    { $sort: { count: -1 } },
  ]);

  return categories.map((cat) => ({
    value: cat._id,
    label: CATEGORY_LABELS[cat._id] || cat._id,
    count: cat.count,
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

interface PageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function BlogPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const selectedCategory = params.category || 'all';
  
  const [articles, categories] = await Promise.all([
    getArticles(selectedCategory !== 'all' ? selectedCategory : undefined),
    getCategories(),
  ]);

  // Construire la liste des filtres
  const allCategories = [
    { value: 'all', label: 'Tous', count: articles.length },
    ...categories,
  ];

  return (
    <>
      <BackgroundPattern />
      
      <div className="relative z-20 min-h-screen">
        <Header />
        
        <main className="pt-24">
          {/* Hero */}
          <section className="py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
              <div className="mx-auto max-w-2xl text-center">
                <h1 className="text-4xl font-bold tracking-tight text-green-800 sm:text-5xl">
                  Le Blog
                </h1>
                <p className="mt-6 text-lg leading-8 text-gray-600">
                  Conseils, tutoriels et actualités du monde de la création vidéo 
                  et du motion design.
                </p>
              </div>

              {/* Filtres par catégorie */}
              {categories.length > 0 && (
                <div className="mt-10 flex flex-wrap justify-center gap-3">
                  {allCategories.map((cat) => (
                    <Link
                      key={cat.value}
                      href={cat.value === 'all' ? '/blog' : `/blog?category=${cat.value}`}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                        selectedCategory === cat.value
                          ? 'bg-green-600 text-white'
                          : 'bg-white text-gray-700 hover:bg-green-50 ring-1 ring-gray-200'
                      }`}
                    >
                      {cat.label}
                      {cat.count > 0 && (
                        <span className="ml-1.5 text-xs opacity-70">({cat.count})</span>
                      )}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Grille d'articles */}
          <section className="py-8 pb-24">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
              {articles.length === 0 ? (
                <div className="text-center py-16">
                  <FileText className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-4 text-lg font-medium text-gray-900">Aucun article</h3>
                  <p className="mt-2 text-gray-500">
                    {selectedCategory !== 'all'
                      ? 'Aucun article dans cette catégorie pour le moment.'
                      : 'Aucun article publié pour le moment.'}
                  </p>
                  {selectedCategory !== 'all' && (
                    <Link
                      href="/blog"
                      className="mt-4 inline-flex items-center gap-2 text-green-600 hover:text-green-700"
                    >
                      <ArrowRight className="h-4 w-4 rotate-180" />
                      Voir tous les articles
                    </Link>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                  {articles.map((post) => (
                    <article
                      key={post._id}
                      className="group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-xl transition-shadow duration-300"
                    >
                      {/* Image */}
                      <div className="relative aspect-[16/9] overflow-hidden">
                        {post.coverImage ? (
                          <Image
                            src={post.coverImage}
                            alt={post.title}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          />
                        ) : (
                          <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                            <FileText className="h-12 w-12 text-white/50" />
                          </div>
                        )}
                        
                        {/* Badge catégorie */}
                        <div className="absolute top-4 left-4">
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-white/90 text-green-700 backdrop-blur-sm">
                            {CATEGORY_LABELS[post.category] || post.category}
                          </span>
                        </div>
                      </div>

                      {/* Contenu */}
                      <div className="flex flex-1 flex-col justify-between p-6">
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
                          <h2 className="text-xl font-bold text-gray-900 group-hover:text-green-600 transition-colors line-clamp-2">
                            <Link href={`/blog/${post.slug}`}>
                              <span className="absolute inset-0" />
                              {post.title}
                            </Link>
                          </h2>

                          {/* Extrait */}
                          {post.excerpt && (
                            <p className="mt-3 text-gray-600 line-clamp-3">
                              {post.excerpt}
                            </p>
                          )}
                        </div>

                        {/* Auteur */}
                        <div className="mt-6 flex items-center gap-3">
                          {post.author.image ? (
                            <Image
                              src={post.author.image}
                              alt={post.author.name}
                              width={36}
                              height={36}
                              className="rounded-full"
                            />
                          ) : (
                            <div className="w-9 h-9 rounded-full bg-green-100 flex items-center justify-center">
                              <span className="text-green-700 text-sm font-medium">
                                {post.author.name.charAt(0).toUpperCase()}
                              </span>
                            </div>
                          )}
                          <span className="text-sm font-medium text-gray-900">
                            {post.author.name}
                          </span>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Newsletter */}
          <section className="py-16 bg-green-600">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
              <div className="mx-auto max-w-2xl text-center">
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Restez informé
                </h2>
                <p className="mt-4 text-lg text-green-100">
                  Recevez nos derniers articles et tutoriels directement dans votre boîte mail.
                </p>
                <form className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                  <input
                    type="email"
                    placeholder="Votre adresse email"
                    className="flex-1 max-w-md rounded-lg border-0 px-4 py-3 text-gray-900 shadow-sm ring-1 ring-inset ring-white/20 placeholder:text-gray-400 focus:ring-2 focus:ring-white"
                  />
                  <button
                    type="submit"
                    className="rounded-lg bg-white px-6 py-3 text-sm font-semibold text-green-600 shadow-sm hover:bg-green-50 transition-colors"
                  >
                    S&apos;abonner
                  </button>
                </form>
                <p className="mt-4 text-xs text-green-200">
                  Pas de spam, désinscription possible à tout moment.
                </p>
              </div>
            </div>
          </section>
        </main>
        
        <Footer />
      </div>
    </>
  );
}
