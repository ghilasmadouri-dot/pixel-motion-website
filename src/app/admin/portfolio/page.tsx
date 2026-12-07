'use client';

import { useState, useEffect } from 'react';
import { ArrowLeft, Play, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import ThemeToggle from '@/components/ui/ThemeToggle';
import DataGrid, { Column } from '@/components/admin/DataGrid';
import Modal from '@/components/admin/Modal';
import VideoForm from '@/components/admin/VideoForm';
import { IVideo } from '@/models/Video';

interface VideoData {
  _id: string;
  title: string;
  description?: string;
  videoUrl: string;
  thumbnailUrl?: string;
  category?: string;
  tags: string[];
  active: boolean;
  viewCount: number;
  createdAt: string;
}

// Extraire l'ID YouTube d'une URL
const extractYouTubeId = (url: string): string | null => {
  if (!url) return null;
  const regex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/i;
  const match = url.match(regex);
  return match ? match[1] : null;
};

export default function PortfolioPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingVideo, setEditingVideo] = useState<VideoData | null>(null);
  const [viewingVideo, setViewingVideo] = useState<VideoData | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const [categoryFilters, setCategoryFilters] = useState<{ value: string; label: string }[]>([]);
  const [categoryLabels, setCategoryLabels] = useState<Record<string, string>>({});

  // Charger les catégories depuis l'API
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch('/api/categories?isActive=true&sortBy=order&sortOrder=asc&limit=100');
        const data = await response.json();
        
        if (data.success) {
          const categoryOptions = data.data.map((cat: { name: string }) => ({
            value: cat.name,
            label: cat.name,
          }));
          setCategoryFilters(categoryOptions);
          
          // Créer un mapping pour l'affichage
          const labels: Record<string, string> = {};
          data.data.forEach((cat: { name: string }) => {
            labels[cat.name] = cat.name;
          });
          setCategoryLabels(labels);
        }
      } catch (error) {
        console.error('Error loading categories:', error);
      }
    };

    fetchCategories();
  }, []);

  const columns: Column<VideoData>[] = [
    {
      key: 'thumbnailUrl',
      label: 'Aperçu',
      width: '120px',
      render: (video) => {
        const youtubeId = extractYouTubeId(video.videoUrl);
        const thumbnail = video.thumbnailUrl || (youtubeId ? `https://img.youtube.com/vi/${youtubeId}/mqdefault.jpg` : '');
        
        return (
          <div className="relative w-24 h-14 rounded overflow-hidden bg-surface-muted group">
            {thumbnail ? (
              <img
                src={thumbnail}
                alt={video.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  if (target.src.includes('maxresdefault')) {
                    target.src = target.src.replace('maxresdefault', 'mqdefault');
                  }
                }}
              />
            ) : (
              <div className="w-full h-full bg-line flex items-center justify-center">
                <Play className="h-6 w-6 text-fg-subtle" />
              </div>
            )}
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
              <Play className="h-6 w-6 text-white" />
            </div>
          </div>
        );
      },
    },
    {
      key: 'title',
      label: 'Titre',
      sortable: true,
      render: (video) => (
        <div>
          <p className="font-medium text-fg line-clamp-1">{video.title}</p>
          {video.description && (
            <p className="text-xs text-fg-subtle line-clamp-1">{video.description}</p>
          )}
        </div>
      ),
    },
    {
      key: 'category',
      label: 'Catégorie',
      sortable: true,
      render: (video) =>
        video.category ? (
          <span className="px-2 py-1 bg-surface-muted text-fg-muted text-xs rounded-full">
            {categoryLabels[video.category] || video.category}
          </span>
        ) : (
          <span className="text-fg-subtle text-xs">-</span>
        ),
    },
    {
      key: 'tags',
      label: 'Tags',
      render: (video) => (
        <div className="flex flex-wrap gap-1 max-w-[200px]">
          {video.tags?.slice(0, 3).map((tag, i) => (
            <span key={i} className="px-1.5 py-0.5 bg-blue-50 dark:bg-blue-500/15 text-blue-600 dark:text-blue-300 text-xs rounded">
              {tag}
            </span>
          ))}
          {video.tags?.length > 3 && (
            <span className="text-xs text-fg-subtle">+{video.tags.length - 3}</span>
          )}
        </div>
      ),
    },
    {
      key: 'viewCount',
      label: 'Vues',
      sortable: true,
      render: (video) => <span className="text-sm text-fg-subtle">{video.viewCount || 0}</span>,
    },
    {
      key: 'active',
      label: 'Statut',
      sortable: true,
      render: (video) => (
        <span
          className={`px-2 py-1 text-xs rounded-full ${
            video.active ? 'bg-brand-soft text-brand-strong' : 'bg-red-100 dark:bg-red-500/15 text-red-700 dark:text-red-300'
          }`}
        >
          {video.active ? 'Actif' : 'Inactif'}
        </span>
      ),
    },
    {
      key: 'createdAt',
      label: 'Créé le',
      sortable: true,
      render: (video) => (
        <span className="text-sm text-fg-subtle">
          {new Date(video.createdAt).toLocaleDateString('fr-FR')}
        </span>
      ),
    },
  ];

  const filters = [
    {
      key: 'category',
      label: 'Catégorie',
      options: categoryFilters,
    },
    {
      key: 'active',
      label: 'Statut',
      options: [
        { value: 'true', label: 'Actif' },
        { value: 'false', label: 'Inactif' },
      ],
    },
  ];

  const handleAdd = () => {
    setEditingVideo(null);
    setModalOpen(true);
  };

  const handleEdit = (video: VideoData) => {
    setEditingVideo(video);
    setModalOpen(true);
  };

  const handleView = (video: VideoData) => {
    setViewingVideo(video);
  };

  const handleDelete = async (ids: string[]) => {
    const promises = ids.map((id) =>
      fetch(`/api/videos/${id}`, { method: 'DELETE' })
    );
    await Promise.all(promises);
    setRefreshKey((k) => k + 1);
  };

  const handleSubmit = async (data: Partial<IVideo>) => {
    const url = editingVideo ? `/api/videos/${editingVideo._id}` : '/api/videos';
    const method = editingVideo ? 'PUT' : 'POST';

    const response = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!result.success) {
      throw new Error(result.message || 'Erreur lors de la sauvegarde');
    }

    setModalOpen(false);
    setEditingVideo(null);
    setRefreshKey((k) => k + 1);
  };

  const viewingYoutubeId = viewingVideo ? extractYouTubeId(viewingVideo.videoUrl) : null;

  return (
    <div className="min-h-screen bg-surface-muted">
      <header className="bg-surface border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Link
                href="/admin"
                className="p-2 text-fg-subtle hover:text-fg-muted hover:bg-surface-muted rounded-lg transition-colors"
              >
                <ArrowLeft className="h-5 w-5" />
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-fg">Portfolio</h1>
                <p className="text-sm text-fg-subtle">Gérez les vidéos de votre portfolio</p>
              </div>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <DataGrid
          key={refreshKey}
          title="Vidéos"
          columns={columns}
          fetchUrl="/api/videos"
          onAdd={handleAdd}
          onEdit={handleEdit}
          onView={handleView}
          onDelete={handleDelete}
          filters={filters}
          searchPlaceholder="Rechercher une vidéo..."
        />
      </main>

      {/* Modal Formulaire */}
      <Modal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingVideo(null);
        }}
        title={editingVideo ? 'Modifier la vidéo' : 'Ajouter une vidéo'}
        size="lg"
      >
        <VideoForm
          video={editingVideo}
          onSubmit={handleSubmit}
          onCancel={() => {
            setModalOpen(false);
            setEditingVideo(null);
          }}
        />
      </Modal>

      {/* Modal Aperçu */}
      <Modal
        isOpen={!!viewingVideo}
        onClose={() => setViewingVideo(null)}
        title={viewingVideo?.title || 'Aperçu'}
        size="xl"
      >
        {viewingVideo && (
          <div className="space-y-4">
            <div className="relative aspect-video bg-black rounded-lg overflow-hidden">
              {viewingYoutubeId ? (
                <iframe
                  src={`https://www.youtube.com/embed/${viewingYoutubeId}`}
                  title={viewingVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-white">
                  <p>Impossible de charger la vidéo</p>
                </div>
              )}
            </div>
            <div className="flex items-center justify-between">
              <div>
                {viewingVideo.category && (
                  <p className="text-sm text-fg-subtle">
                    Catégorie : {categoryLabels[viewingVideo.category] || viewingVideo.category}
                  </p>
                )}
                <p className="text-sm text-fg-subtle">Vues : {viewingVideo.viewCount || 0}</p>
              </div>
              <a
                href={viewingVideo.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-red-600 dark:text-red-300 hover:text-red-700 dark:hover:text-red-300"
              >
                <ExternalLink className="h-4 w-4" />
                Voir sur YouTube
              </a>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
