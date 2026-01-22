// app/blog/page.tsx
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import BackgroundPattern from '@/components/ui/BackgroundPattern';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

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

// Types
interface BlogPost {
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

// Articles de démonstration
const posts: BlogPost[] = [
  {
    slug: 'tendances-motion-design-2025',
    title: 'Les tendances du motion design en 2025',
    excerpt: 'Découvrez les nouvelles tendances qui façonnent l\'industrie du motion design cette année. De l\'animation 3D aux micro-interactions, en passant par l\'IA générative.',
    coverImage: '/photos/blog/motion-trends.jpg',
    publishedAt: '2025-01-15',
    readingTime: 5,
    category: 'Tendances',
    author: {
      name: 'Florent Lefèvre',
      image: '/photos/team/florent.jpg',
    },
  },
  {
    slug: 'optimiser-workflow-premiere-pro',
    title: 'Optimiser son workflow dans Premiere Pro',
    excerpt: 'Conseils et astuces pour gagner du temps et améliorer votre efficacité dans Adobe Premiere Pro. Raccourcis, proxies, et organisation de projet.',
    coverImage: '/photos/blog/premiere-workflow.jpg',
    publishedAt: '2025-01-10',
    readingTime: 8,
    category: 'Tutoriels',
    author: {
      name: 'Florent Lefèvre',
      image: '/photos/team/florent.jpg',
    },
  },
  {
    slug: 'colorimetrie-video-guide',
    title: 'Guide complet de la colorimétrie vidéo',
    excerpt: 'Maîtrisez l\'art de l\'étalonnage couleur pour donner vie à vos créations vidéo. LUTs, scopes, et techniques professionnelles.',
    coverImage: '/photos/blog/color-grading.jpg',
    publishedAt: '2025-01-05',
    readingTime: 12,
    category: 'Techniques',
    author: {
      name: 'Florent Lefèvre',
      image: '/photos/team/florent.jpg',
    },
  },
  {
    slug: 'after-effects-expressions-bases',
    title: 'Les bases des expressions After Effects',
    excerpt: 'Apprenez à utiliser les expressions pour automatiser vos animations et créer des effets dynamiques dans After Effects.',
    coverImage: '/photos/blog/ae-expressions.jpg',
    publishedAt: '2024-12-28',
    readingTime: 10,
    category: 'Tutoriels',
    author: {
      name: 'Florent Lefèvre',
      image: '/photos/team/florent.jpg',
    },
  },
  {
    slug: 'choisir-format-video-export',
    title: 'Bien choisir son format d\'export vidéo',
    excerpt: 'H.264, ProRes, DNxHD... Quel format choisir pour vos exports ? Guide complet des codecs et conteneurs vidéo.',
    coverImage: '/photos/blog/video-formats.jpg',
    publishedAt: '2024-12-20',
    readingTime: 7,
    category: 'Techniques',
    author: {
      name: 'Florent Lefèvre',
      image: '/photos/team/florent.jpg',
    },
  },
  {
    slug: 'creer-showreel-efficace',
    title: 'Comment créer un showreel efficace',
    excerpt: 'Les secrets d\'un showreel qui capte l\'attention. Structure, durée, musique et sélection des meilleurs travaux.',
    coverImage: '/photos/blog/showreel.jpg',
    publishedAt: '2024-12-15',
    readingTime: 6,
    category: 'Conseils',
    author: {
      name: 'Florent Lefèvre',
      image: '/photos/team/florent.jpg',
    },
  },
];

// Catégories
const categories = ['Tous', 'Tendances', 'Tutoriels', 'Techniques', 'Conseils'];

// Formater la date
const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
};

export default function BlogPage() {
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
              <div className="mt-10 flex flex-wrap justify-center gap-3">
                {categories.map((category) => (
                  <button
                    key={category}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      category === 'Tous'
                        ? 'bg-green-600 text-white'
                        : 'bg-white text-gray-700 hover:bg-green-50 ring-1 ring-gray-200'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Grille d'articles */}
          <section className="py-8 pb-24">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {posts.map((post) => (
                  <article
                    key={post.slug}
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
                        <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-green-600" />
                      )}
                      
                      {/* Badge catégorie */}
                      <div className="absolute top-4 left-4">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-white/90 text-green-700 backdrop-blur-sm">
                          {post.category}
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
                        <p className="mt-3 text-gray-600 line-clamp-3">
                          {post.excerpt}
                        </p>
                      </div>

                      {/* Auteur */}
                      <div className="mt-6 flex items-center gap-3">
                        {post.author.image && (
                          <Image
                            src={post.author.image}
                            alt={post.author.name}
                            width={36}
                            height={36}
                            className="rounded-full"
                          />
                        )}
                        <span className="text-sm font-medium text-gray-900">
                          {post.author.name}
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {/* Pagination ou Load More */}
              <div className="mt-12 text-center">
                <button className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 transition-colors">
                  Charger plus d'articles
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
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
                    S'abonner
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
