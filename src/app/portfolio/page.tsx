'use client'

import type { NextPage } from 'next'
import { useState, useEffect, useMemo, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { Search, X, Play } from 'lucide-react'
import BackgroundPattern from '@/components/ui/BackgroundPattern'

// Types
interface Video {
  id: string;
  title: string;
  description: string;
  video?: string;
  youtubeId?: string;
  category: string;
  isYouTube?: boolean;
  thumbnailUrl?: string;
}

interface ApiVideo {
  _id?: string;
  title?: string;
  description?: string;
  videoUrl?: string;
  category?: string;
  thumbnailUrl?: string;
}

// Composant pour les particules animées (mémorisé)
const AnimatedParticles = () => {
  const particles = useMemo(() => 
    Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 15 + 10,
      delay: Math.random() * 5,
      color: i % 3 === 0 ? '#10b981' : i % 3 === 1 ? '#f59e0b' : '#6b7280',
    })),
    []
  );

  return (
    <>
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            background: particle.color,
          }}
          animate={{
            y: [0, -20, 0],
            x: [0, 10, -10, 0],
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </>
  );
};

// Composant carte vidéo
const VideoCard = ({ video }: { video: Video }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      layout
      variants={itemVariants}
      whileHover="hover"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="bg-surface/90 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden border border-line/50 group"
    >
      <div className="relative aspect-video overflow-hidden">
        {video.isYouTube && video.youtubeId ? (
          <div className="relative w-full h-full">
            {/* Thumbnail YouTube avec lazy loading */}
            {!isHovered ? (
              <div className="relative w-full h-full">
                <Image
                  src={`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`}
                  alt={video.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors">
                  <Play className="w-16 h-16 text-white opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                </div>
              </div>
            ) : (
              <iframe
                src={`https://www.youtube.com/embed/${video.youtubeId}?rel=0&controls=1&autoplay=1&mute=1`}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
                className="absolute top-0 left-0 w-full h-full"
              />
            )}
          </div>
        ) : video.video ? (
          <video
            src={video.video}
            className="w-full h-full object-cover"
            controls
            preload="metadata"
            poster={video.thumbnailUrl}
          />
        ) : video.thumbnailUrl ? (
          <Image
            src={video.thumbnailUrl}
            alt={video.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-surface-muted">
            <p className="text-fg-subtle">Vidéo non disponible</p>
          </div>
        )}
      </div>

      <div className="p-6">
        <div className="flex flex-wrap gap-2 mb-3">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-brand-soft-fg bg-brand-soft rounded-full">
            {video.category}
          </span>
          {video.isYouTube && (
            <span className="inline-block px-3 py-1 text-xs font-semibold text-red-600 bg-red-100 dark:text-red-300 dark:bg-red-500/15 rounded-full">
              YouTube
            </span>
          )}
        </div>
        <h3 className="text-xl font-semibold mb-2 text-brand-strong line-clamp-2">
          {video.title}
        </h3>
        <p className="text-fg-muted line-clamp-3">{video.description}</p>
      </div>
    </motion.div>
  );
};

// Variants d'animation
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.2,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      staggerChildren: 0.05,
      staggerDirection: -1,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 20,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 24,
      mass: 0.9,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.9,
    y: -10,
    transition: {
      duration: 0.3,
      ease: "easeInOut",
    },
  },
  hover: {
    y: -8,
    scale: 1.02,
    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.15), 0 10px 10px -5px rgba(0, 0, 0, 0.1)",
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 17,
    },
  },
};

// Fonction pour extraire l'ID YouTube
const extractYouTubeId = (url: string): string | null => {
  const youtubeRegex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/i;
  const match = url.match(youtubeRegex);
  return match ? match[1] : null;
};

// Fonction pour transformer les données API
const transformVideoData = (apiData: { data?: ApiVideo[] } | ApiVideo[]): Video[] => {
  const videos = Array.isArray(apiData) ? apiData : apiData.data || [];

  if (!Array.isArray(videos)) {
    console.error("Format de données invalide", apiData);
    return [];
  }

  return videos.map((item) => {
    const youtubeId = item.videoUrl ? extractYouTubeId(item.videoUrl) : null;
    const isYouTube = !!youtubeId;

    return {
      id: item._id || String(Math.random()),
      title: item.title || "Sans titre",
      description: item.description || "",
      video: !isYouTube ? item.videoUrl : undefined,
      youtubeId: youtubeId || undefined,
      category: item.category || "Non classé",
      isYouTube,
      thumbnailUrl: item.thumbnailUrl,
    };
  });
};

const Portfolio: NextPage = () => {
  const [videoProjects, setVideoProjects] = useState<Video[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Récupérer les projets depuis l'API
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setIsLoading(true);
        const response = await fetch('/api/videos');

        if (!response.ok) {
          throw new Error('Erreur lors de la récupération des vidéos');
        }

        const data = await response.json();
        const transformedVideos = transformVideoData(data);

        if (transformedVideos.length > 0) {
          setVideoProjects(transformedVideos);
          setError(null);
        } else {
          setVideoProjects([]);
          setError('Aucune vidéo trouvée');
        }
      } catch (err) {
        console.error('Erreur:', err);
        setError(err instanceof Error ? err.message : 'Une erreur est survenue');
      } finally {
        setIsLoading(false);
      }
    };

    fetchProjects();
  }, []);

  // Extraire les catégories uniques
  const categories = useMemo(() => 
    Array.from(new Set(videoProjects.map((video) => video.category))),
    [videoProjects]
  );

  // Filtrer les vidéos
  const filteredVideos = useMemo(() => {
    return videoProjects.filter((video) => {
      const categoryMatch = selectedCategory ? video.category === selectedCategory : true;
      const titleMatch = searchQuery
        ? video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          video.description.toLowerCase().includes(searchQuery.toLowerCase())
        : true;
      return categoryMatch && titleMatch;
    });
  }, [videoProjects, selectedCategory, searchQuery]);

  // Handlers
  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  }, []);

  const resetFilters = useCallback(() => {
    setSelectedCategory(null);
    setSearchQuery('');
  }, []);

  // État de chargement
  if (isLoading) {
    return (
      <>
        <BackgroundPattern />
        <div className="relative z-20 flex flex-col justify-center items-center h-screen gap-4">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-brand border-t-transparent" />
          <p className="text-fg-muted">Chargement du portfolio...</p>
        </div>
      </>
    );
  }

  // État d'erreur
  if (error && videoProjects.length === 0) {
    return (
      <>
        <BackgroundPattern />
        <Header />
        <div className="relative z-20 flex flex-col justify-center items-center h-screen gap-4">
          <p className="text-red-500 text-lg">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-brand text-on-brand rounded-xl hover:bg-brand transition-colors"
          >
            Réessayer
          </button>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      {/* Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <BackgroundPattern />
        <AnimatedParticles />
      </div>

      {/* Overlay */}
      <div className="fixed inset-0 bg-surface/10 backdrop-blur-[0.5px] pointer-events-none z-10" />

      {/* Contenu principal */}
      <div className="relative z-20 min-h-screen">
        <Header />
        
        <div className="container mx-auto px-4 py-8 mt-24">
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-pretty text-brand-strong mb-8 text-center">
            Mon Portfolio professionnel
          </h1>

          {/* Compteur de résultats */}
          {filteredVideos.length > 0 && (
            <p className="text-center mb-6 text-fg-muted text-lg">
              {filteredVideos.length} vidéo{filteredVideos.length > 1 ? 's' : ''} trouvée{filteredVideos.length > 1 ? 's' : ''}
              {searchQuery && (
                <span>
                  {' '}contenant "<strong className="text-accent">{searchQuery}</strong>"
                </span>
              )}
              {selectedCategory && (
                <span>
                  {' '}dans la catégorie <strong className="text-brand">{selectedCategory}</strong>
                </span>
              )}
            </p>
          )}

          {/* Barre de recherche et filtres */}
          <div className="mb-8">
            {/* Recherche */}
            <motion.div
              className="flex justify-center mb-4"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <div className="relative w-full max-w-lg">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search size={18} className="text-fg-subtle" />
                </div>
                <input
                  type="text"
                  placeholder="Rechercher par titre ou description..."
                  value={searchQuery}
                  onChange={handleSearchChange}
                  className="w-full pl-10 pr-10 py-3 rounded-xl border-2 border-line bg-surface/80 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-brand focus:border-brand transition-all duration-200 placeholder-fg-subtle"
                  aria-label="Rechercher dans le portfolio"
                />
                {(searchQuery || selectedCategory) && (
                  <button
                    onClick={resetFilters}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-fg-subtle hover:text-accent transition-colors"
                    aria-label="Réinitialiser les filtres"
                  >
                    <X size={20} />
                  </button>
                )}
              </div>
            </motion.div>

            {/* Filtres par catégorie */}
            <motion.div
              className="flex flex-wrap justify-center gap-2"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
            >
              <motion.button
                className={`px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-200 backdrop-blur-sm ${
                  selectedCategory === null
                    ? 'bg-brand text-on-brand shadow-lg'
                    : 'bg-surface/80 text-brand-strong hover:bg-brand-soft border border-brand/30'
                }`}
                onClick={() => setSelectedCategory(null)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Tous ({videoProjects.length})
              </motion.button>

              {categories.map((category) => {
                const count = videoProjects.filter((v) => v.category === category).length;
                return (
                  <motion.button
                    key={category}
                    className={`px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-200 backdrop-blur-sm ${
                      selectedCategory === category
                        ? 'bg-brand text-on-brand shadow-lg'
                        : 'bg-surface/80 text-brand-strong hover:bg-brand-soft border border-brand/30'
                    }`}
                    onClick={() => setSelectedCategory(category)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {category} ({count})
                  </motion.button>
                );
              })}
            </motion.div>
          </div>

          {/* Grille de vidéos */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <AnimatePresence mode="popLayout">
              {filteredVideos.map((video) => (
                <VideoCard key={video.id} video={video} />
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Message si aucun résultat */}
          {filteredVideos.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="text-center py-12"
            >
              <p className="text-fg-muted text-lg mb-4">
                Aucun projet ne correspond à vos critères de recherche.
              </p>
              <button
                onClick={resetFilters}
                className="px-6 py-3 bg-brand text-on-brand rounded-xl hover:bg-brand transition-colors font-semibold"
              >
                Réinitialiser les filtres
              </button>
            </motion.div>
          )}
        </div>
        
        <Footer />
      </div>
    </>
  );
};

export default Portfolio;
