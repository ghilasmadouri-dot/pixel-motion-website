'use client';

import { useState, useEffect } from 'react';
import { Loader2, Youtube, Image as ImageIcon } from 'lucide-react';
import { IVideo } from '@/models/Video';

interface VideoFormProps {
  video?: Partial<IVideo> | null;
  onSubmit: (data: Partial<IVideo>) => Promise<void>;
  onCancel: () => void;
}

export default function VideoForm({ video, onSubmit, onCancel }: VideoFormProps) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    videoUrl: '',
    thumbnailUrl: '',
    category: '',
    tags: [] as string[],
    active: true,
  });

  const [tagsInput, setTagsInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [categories, setCategories] = useState<{ value: string; label: string }[]>([]);
  const [loadingCategories, setLoadingCategories] = useState(true);

  // Pré-remplir le formulaire si édition
  useEffect(() => {
    if (video) {
      setFormData({
        title: video.title || '',
        description: video.description || '',
        videoUrl: video.videoUrl || '',
        thumbnailUrl: video.thumbnailUrl || '',
        category: video.category || '',
        tags: video.tags || [],
        active: video.active !== false,
      });
      setTagsInput((video.tags || []).join(', '));
    }
  }, [video]);

  // Charger les catégories depuis l'API
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoadingCategories(true);
        const response = await fetch('/api/categories?isActive=true&sortBy=order&sortOrder=asc&limit=100');
        const data = await response.json();
        
        if (data.success) {
          const categoryOptions = data.data.map((cat: { name: string }) => ({
            value: cat.name,
            label: cat.name,
          }));
          setCategories(categoryOptions);
        }
      } catch (error) {
        console.error('Error loading categories:', error);
      } finally {
        setLoadingCategories(false);
      }
    };

    fetchCategories();
  }, []);

  // Extraire l'ID YouTube de l'URL
  const extractYouTubeId = (url: string): string | null => {
    const patterns = [
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
      /^([a-zA-Z0-9_-]{11})$/,
    ];

    for (const pattern of patterns) {
      const match = url.match(pattern);
      if (match) return match[1];
    }
    return null;
  };

  // Gérer le changement d'URL YouTube
  const handleVideoUrlChange = (url: string) => {
    setFormData((prev) => ({ ...prev, videoUrl: url }));

    const youtubeId = extractYouTubeId(url);
    if (youtubeId && !formData.thumbnailUrl) {
      setFormData((prev) => ({
        ...prev,
        thumbnailUrl: `https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`,
      }));
    }
  };

  // Gérer les tags
  const handleTagsChange = (value: string) => {
    setTagsInput(value);
    const tags = value
      .split(',')
      .map((tag) => tag.trim())
      .filter((tag) => tag.length > 0);
    setFormData((prev) => ({ ...prev, tags }));
  };

  // Soumettre le formulaire
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (!formData.title?.trim()) {
        throw new Error('Le titre est requis');
      }
      if (!formData.videoUrl?.trim()) {
        throw new Error("L'URL de la vidéo est requise");
      }

      await onSubmit(formData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur est survenue');
    } finally {
      setLoading(false);
    }
  };

  const youtubeId = extractYouTubeId(formData.videoUrl);

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="p-4 bg-red-50 dark:bg-red-500/15 border border-red-200 dark:border-red-500/30 rounded-lg text-red-700 dark:text-red-300 text-sm">
          {error}
        </div>
      )}

      {/* URL YouTube */}
      <div>
        <label className="block text-sm font-medium text-fg-muted mb-1">
          URL de la vidéo <span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <Youtube className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-red-500" />
          <input
            type="text"
            value={formData.videoUrl}
            onChange={(e) => handleVideoUrlChange(e.target.value)}
            placeholder="https://www.youtube.com/watch?v=..."
            className="w-full pl-10 pr-4 py-2 border border-line rounded-lg focus:ring-2 focus:ring-brand focus:border-brand bg-surface text-fg"
          />
        </div>
        {youtubeId && <p className="mt-1 text-xs text-fg-subtle">ID YouTube détecté : {youtubeId}</p>}
      </div>

      {/* Aperçu thumbnail */}
      {formData.thumbnailUrl && (
        <div>
          <label className="block text-sm font-medium text-fg-muted mb-1">Aperçu</label>
          <div className="relative aspect-video w-full max-w-md rounded-lg overflow-hidden bg-surface-muted">
            <img
              src={formData.thumbnailUrl}
              alt="Thumbnail"
              className="w-full h-full object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                if (target.src.includes('maxresdefault')) {
                  target.src = target.src.replace('maxresdefault', 'hqdefault');
                }
              }}
            />
          </div>
        </div>
      )}

      {/* Titre */}
      <div>
        <label className="block text-sm font-medium text-fg-muted mb-1">
          Titre <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={formData.title}
          onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
          placeholder="Titre de la vidéo"
          className="w-full px-4 py-2 border border-line rounded-lg focus:ring-2 focus:ring-brand focus:border-brand bg-surface text-fg"
        />
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium text-fg-muted mb-1">Description</label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
          rows={4}
          placeholder="Description de la vidéo..."
          className="w-full px-4 py-2 border border-line rounded-lg focus:ring-2 focus:ring-brand focus:border-brand resize-none bg-surface text-fg"
        />
      </div>

      {/* Catégorie */}
      <div>
        <label className="block text-sm font-medium text-fg-muted mb-1">
          Catégorie <span className="text-red-500">*</span>
        </label>
        {loadingCategories ? (
          <div className="w-full px-4 py-2 border border-line rounded-lg bg-surface-muted text-fg-subtle flex items-center gap-2">
            <Loader2 className="h-4 w-4 animate-spin" />
            Chargement des catégories...
          </div>
        ) : (
          <>
            <select
              value={formData.category}
              onChange={(e) => setFormData((prev) => ({ ...prev, category: e.target.value }))}
              className="w-full px-4 py-2 border border-line rounded-lg focus:ring-2 focus:ring-brand focus:border-brand bg-surface text-fg"
              required
            >
              <option value="">Sélectionner une catégorie</option>
              {categories.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>
            {categories.length === 0 && (
              <p className="mt-1 text-xs text-orange-600 dark:text-orange-300">
                Aucune catégorie active. Veuillez en créer une dans la section Catégories.
              </p>
            )}
          </>
        )}
      </div>

      {/* Tags */}
      <div>
        <label className="block text-sm font-medium text-fg-muted mb-1">Tags</label>
        <input
          type="text"
          value={tagsInput}
          onChange={(e) => handleTagsChange(e.target.value)}
          placeholder="motion design, 3D, animation (séparés par des virgules)"
          className="w-full px-4 py-2 border border-line rounded-lg focus:ring-2 focus:ring-brand focus:border-brand bg-surface text-fg"
        />
        {formData.tags.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1">
            {formData.tags.map((tag, index) => (
              <span key={index} className="px-2 py-0.5 bg-surface-muted text-fg-muted text-xs rounded-full">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Thumbnail personnalisée */}
      <div>
        <label className="block text-sm font-medium text-fg-muted mb-1">
          URL de la miniature (optionnel)
        </label>
        <div className="relative">
          <ImageIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-fg-subtle" />
          <input
            type="text"
            value={formData.thumbnailUrl}
            onChange={(e) => setFormData((prev) => ({ ...prev, thumbnailUrl: e.target.value }))}
            placeholder="URL de l'image (auto-généré si vide)"
            className="w-full pl-10 pr-4 py-2 border border-line rounded-lg focus:ring-2 focus:ring-brand focus:border-brand bg-surface text-fg"
          />
        </div>
      </div>

      {/* Option active */}
      <div className="flex items-center gap-2">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={formData.active}
            onChange={(e) => setFormData((prev) => ({ ...prev, active: e.target.checked }))}
            className="h-4 w-4 rounded border-line text-brand focus:ring-brand"
          />
          <span className="text-sm text-fg-muted">Vidéo active (visible sur le site)</span>
        </label>
      </div>

      {/* Boutons */}
      <div className="flex justify-end gap-3 pt-4 border-t border-line">
        <button
          type="button"
          onClick={onCancel}
          disabled={loading}
          className="px-4 py-2 text-fg-muted bg-surface-muted hover:bg-line rounded-lg transition-colors disabled:opacity-50"
        >
          Annuler
        </button>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-2 px-4 py-2 bg-brand text-on-brand rounded-lg hover:bg-brand transition-colors disabled:opacity-50"
        >
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}
          {video ? 'Mettre à jour' : 'Créer'}
        </button>
      </div>
    </form>
  );
}
