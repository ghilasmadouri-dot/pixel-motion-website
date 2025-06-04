'use client'

import type { NextPage } from 'next'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Search } from 'lucide-react';

// Background animé personnalisé pour GAIA
const GAIAAnimatedBackground = () => {
  const [particles, setParticles] = useState([]);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const newParticles = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 15 + 10,
      delay: Math.random() * 5,
    }));
    setParticles(newParticles);
  }, []);

  if (!isClient) {
    return (
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <svg
          aria-hidden="true"
          className="absolute inset-x-0 top-0 -z-10 h-full w-full stroke-gray-200 [mask-image:radial-gradient(32rem_32rem_at_center,white,transparent)]"
        >
          <defs>
            <pattern
              x="50%"
              y={-1}
              id="portfolio-pattern"
              width={200}
              height={200}
              patternUnits="userSpaceOnUse"
            >
              <path d="M.5 200V.5H200" fill="none" />
            </pattern>
          </defs>
          <svg x="50%" y={-1} className="overflow-visible fill-gray-50">
            <path
              d="M-200 0h201v201h-201Z M600 0h201v201h-201Z M-400 600h201v201h-201Z M200 800h201v201h-201Z"
              strokeWidth={0}
            />
          </svg>
          <rect fill="url(#portfolio-pattern)" width="100%" height="100%" strokeWidth={0} />
        </svg>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Background pattern similaire à vos autres pages */}
      <svg
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-full w-full stroke-gray-200 [mask-image:radial-gradient(32rem_32rem_at_center,white,transparent)]"
      >
        <defs>
          <pattern
            x="50%"
            y={-1}
            id="portfolio-pattern"
            width={200}
            height={200}
            patternUnits="userSpaceOnUse"
          >
            <path d="M.5 200V.5H200" fill="none" />
          </pattern>
        </defs>
        <svg x="50%" y={-1} className="overflow-visible fill-gray-50">
          <path
            d="M-200 0h201v201h-201Z M600 0h201v201h-201Z M-400 600h201v201h-201Z M200 800h201v201h-201Z"
            strokeWidth={0}
          />
        </svg>
        <rect fill="url(#portfolio-pattern)" width="100%" height="100%" strokeWidth={0} />
      </svg>

      {/* Effet de blur avec les couleurs GAIA */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 left-1/2 -z-10 -ml-24 transform-gpu overflow-hidden blur-3xl lg:ml-24 xl:ml-48"
      >
        <div
          style={{
            clipPath:
              'polygon(63.1% 29.5%, 100% 17.1%, 76.6% 3%, 48.4% 0%, 44.6% 4.7%, 54.5% 25.3%, 59.8% 49%, 55.2% 57.8%, 44.4% 57.2%, 27.8% 47.9%, 35.1% 81.5%, 0% 97.7%, 39.2% 100%, 35.2% 81.4%, 97.2% 52.8%, 63.1% 29.5%)',
          }}
          className="aspect-801/1036 w-[50.0625rem] bg-gradient-to-tr from-green-200 via-orange-200 to-green-300 opacity-20"
        />
      </div>

      {/* Particules flottantes avec les couleurs GAIA */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            background: `${particle.id % 3 === 0 ? '#10b981' : particle.id % 3 === 1 ? '#f59e0b' : '#6b7280'}`,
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

      {/* Éléments de timeline de montage vidéo */}
      <motion.div
        className="absolute bottom-20 left-10 right-10 h-1 bg-gradient-to-r from-transparent via-green-600 to-transparent opacity-20"
        animate={{
          scaleX: [0.5, 1, 0.5],
          opacity: [0.1, 0.3, 0.1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Cursor de lecture */}
      <motion.div
        className="absolute bottom-19 left-10 w-0.5 h-3 bg-orange-400 opacity-60"
        animate={{
          x: [0, 400, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Formes géométriques subtiles */}
      {Array.from({ length: 6 }, (_, i) => (
        <motion.div
          key={`shape-${i}`}
          className="absolute opacity-5"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            rotate: [0, 360],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 20 + Math.random() * 10,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 5,
          }}
        >
          <div 
            className={`w-8 h-8 ${i % 2 === 0 ? 'bg-green-600' : 'bg-orange-400'} ${i % 3 === 0 ? 'rounded-full' : 'rounded'}`}
          />
        </motion.div>
      ))}
    </div>
  );
};

// Définition actualisée pour correspondre à votre API
type Video = {
  id: string;
  title: string;
  description: string;
  video?: string; 
  youtubeId?: string;
  category: string;
  isYouTube?: boolean;
  thumbnailUrl?: string;
}

const Portfolio: NextPage = () => {
  // État pour stocker tous les projets et la catégorie sélectionnée
  const [videoProjects, setVideoProjects] = useState<Video[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  
  // Récupérer les projets depuis MongoDB
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setIsLoading(true);
        const response = await fetch('/api/videos');
        
        if (!response.ok) {
          throw new Error('Erreur lors de la récupération des vidéos ...');
        }
        
        const data = await response.json();
        console.log('Données reçues de l\'API:', data);
        
        // Transformer les données pour les rendre compatibles avec notre interface Video
        const transformVideoData = (apiData: any): Video[] => {
          const videos = apiData.data || apiData;
          
          if (!Array.isArray(videos)) {
            console.error("Impossible de trouver un tableau de vidéos dans la réponse", apiData);
            return [];
          }
          
          return videos.map(item => {
            let youtubeId = null;
            let isYouTube = false;
            
            if (item.videoUrl) {
              const youtubeRegex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/i;
              const match = item.videoUrl.match(youtubeRegex);
              
              if (match && match[1]) {
                youtubeId = match[1];
                isYouTube = true;
              }
            }
            
            return {
              id: item._id || String(Math.random()),
              title: item.title || "Sans titre",
              description: item.description || "",
              video: !isYouTube ? item.videoUrl : undefined,
              youtubeId: youtubeId,
              category: item.category || "Non classé",
              isYouTube: isYouTube,
              thumbnailUrl: item.thumbnailUrl
            };
          });
        };
        
        const transformedVideos = transformVideoData(data);
        
        if (transformedVideos.length > 0) {
          setVideoProjects(transformedVideos);
          setError(null);
        } else {
          console.warn('Aucune vidéo trouvée dans la réponse:', data);
          setVideoProjects([]);
          setError('Aucune vidéo trouvée');
        }
        
        setIsLoading(false);
      } catch (err) {
        console.error('Erreur lors de la récupération des vidéos:', err);
        setError(err instanceof Error ? err.message : 'Une erreur est survenue');
        setIsLoading(false);
      }
    };

    fetchProjects();
  }, []);
  
  // Extraire toutes les catégories uniques
  const categories = Array.isArray(videoProjects) 
    ? Array.from(new Set(videoProjects.map(video => video.category))) 
    : [];
  
  // Filtrer les projets selon la catégorie sélectionnée ET la recherche par titre
  const filteredVideos = Array.isArray(videoProjects) 
    ? videoProjects.filter(video => {
        const categoryMatch = selectedCategory ? video.category === selectedCategory : true;
        const titleMatch = searchQuery 
          ? video.title.toLowerCase().includes(searchQuery.toLowerCase())
          : true;
        return categoryMatch && titleMatch;
      })
    : [];

  // Gérer la recherche
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  // Réinitialiser tous les filtres
  const resetFilters = () => {
    setSelectedCategory(null);
    setSearchQuery('');
  };

  // Variants pour les animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.08,
        delayChildren: 0.2
      }
    },
    exit: {
      opacity: 0,
      transition: { 
        staggerChildren: 0.05,
        staggerDirection: -1
      }
    }
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 20,
      scale: 0.95
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: { 
        type: "spring",
        stiffness: 300,
        damping: 24,
        mass: 0.9
      }
    },
    exit: { 
      opacity: 0,
      scale: 0.9,
      y: -10,
      transition: { 
        duration: 0.3,
        ease: "easeInOut"
      }
    },
    hover: {
      y: -8,
      scale: 1.02,
      boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.25), 0 10px 10px -5px rgba(0, 0, 0, 0.25)",
      transition: { 
        type: "spring", 
        stiffness: 400, 
        damping: 17 
      }
    }
  };

  // Gestion des états de chargement et d'erreur
  if (isLoading) {
    return (
      <>
        <GAIAAnimatedBackground />
        <div className="relative z-20 flex justify-center items-center h-screen">
          <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-green-600"></div>
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <GAIAAnimatedBackground />
        <div className="relative z-20 flex justify-center items-center h-screen text-red-500">
          <p>{error}</p>
        </div>
      </>
    );
  }

  return (
    <>
      {/* Background animé GAIA */}
      <GAIAAnimatedBackground />
      
      {/* Overlay subtil pour la lisibilité */}
      <div className="fixed inset-0 bg-white/10 backdrop-blur-[0.5px] pointer-events-none z-10" />
      
      {/* Contenu principal */}
      <div className="relative z-20 min-h-screen">
        <Header />
        <div className="container mx-auto px-4 py-8 mt-24">
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-pretty text-green-800 mb-8 text-center">
            Notre Portfolio
          </h1>
          
          {/* Affichage des résultats du filtre */}
          {filteredVideos.length > 0 ? (
            <p className="text-center mb-6 text-gray-700 text-lg">
              {filteredVideos.length} vidéo{filteredVideos.length > 1 ? 's' : ''} trouvée{filteredVideos.length > 1 ? 's' : ''}
              {searchQuery && <span> contenant "<strong className="text-orange-400">{searchQuery}</strong>"</span>}
              {selectedCategory && <span> dans la catégorie <strong className="text-green-600">{selectedCategory}</strong></span>}
            </p>
          ) : null}
          
          {/* Barre de filtres et recherche */}
          <div className="mb-8">
            {/* Barre de recherche */}
            <motion.div 
              className="flex justify-center mb-4"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                ease: "easeOut"
              }}
            >
              <div className="relative w-full max-w-lg">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search size={18} className="text-gray-500" />
                </div>
                <input
                  type="text"
                  placeholder="Rechercher par titre..."
                  value={searchQuery}
                  onChange={handleSearchChange}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-gray-300 bg-white/80 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-green-600 transition-all duration-200 placeholder-gray-500"
                />
                {(searchQuery || selectedCategory) && (
                  <button
                    onClick={resetFilters}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-orange-400 text-xl"
                  >
                    ×
                  </button>
                )}
              </div>
            </motion.div>
            
            {/* Boutons de filtres par catégorie */}
            <motion.div 
              className="flex flex-wrap justify-center gap-2"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                ease: "easeOut",
                delay: 0.1
              }}
            >
              <motion.button 
                className={`px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-200 backdrop-blur-sm
                  ${selectedCategory === null 
                    ? 'bg-green-600 text-white shadow-lg' 
                    : 'bg-white/80 text-green-800 hover:bg-green-50 border border-green-200'}`}
                onClick={() => setSelectedCategory(null)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                Tous
              </motion.button>
              
              {categories.map((category) => (
                <motion.button 
                  key={category}
                  className={`px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-200 backdrop-blur-sm
                    ${selectedCategory === category 
                      ? 'bg-green-600 text-white shadow-lg' 
                      : 'bg-white/80 text-green-800 hover:bg-green-50 border border-green-200'}`}
                  onClick={() => setSelectedCategory(category)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  {category}
                </motion.button>
              ))}
            </motion.div>
          </div>
          
          {/* Affichage des vidéos filtrées avec animation */}
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <AnimatePresence mode="popLayout">
              {filteredVideos.map((video) => (
                <motion.div
                  layout
                  key={video.id}
                  variants={itemVariants}
                  whileHover="hover"
                  className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden border border-white/50"
                >
                  <div className="relative aspect-video">
                    {video.isYouTube && video.youtubeId ? (
                      <div className="relative w-full h-full">
                        <iframe
                          src={`https://www.youtube.com/embed/${video.youtubeId}?rel=0&controls=1`}
                          title={video.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="absolute top-0 left-0 w-full h-full rounded-t-2xl"
                        ></iframe>
                      </div>
                    ) : video.video ? (
                      <video 
                        src={video.video} 
                        className="w-full h-full object-cover rounded-t-2xl"
                        controls
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gray-100 rounded-t-2xl">
                        {video.thumbnailUrl ? (
                          <img 
                            src={video.thumbnailUrl} 
                            alt={video.title}
                            className="w-full h-full object-cover rounded-t-2xl" 
                          />
                        ) : (
                          <p className="text-gray-500">Vidéo non disponible</p>
                        )}
                      </div>
                    )}
                  </div>
                  
                  <div className="p-6">
                    <div className="flex flex-wrap gap-2 mb-3">
                      <span className="inline-block px-3 py-1 text-xs font-semibold text-green-700 bg-green-100 rounded-full">
                        {video.category}
                      </span>
                      {video.isYouTube && (
                        <span className="inline-block px-3 py-1 text-xs font-semibold text-red-600 bg-red-100 rounded-full">
                          YouTube
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl font-semibold mb-2 text-green-800">{video.title}</h3>
                    <p className="text-gray-600">{video.description}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
          
          {/* Message si aucun projet ne correspond aux filtres */}
          {filteredVideos.length === 0 && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="text-center py-12 col-span-full"
            >
              <p className="text-gray-600 text-lg mb-4">
                Aucun projet ne correspond à vos critères de recherche.
                {searchQuery && <span> Essayez de modifier votre recherche "<strong className="text-orange-400">{searchQuery}</strong>".</span>}
                {selectedCategory && <span> Essayez une autre catégorie que "<strong className="text-green-600">{selectedCategory}</strong>".</span>}
              </p>
              <button
                onClick={resetFilters}
                className="px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors font-semibold"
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