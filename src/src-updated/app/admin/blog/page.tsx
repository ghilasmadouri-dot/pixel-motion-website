'use client';

import { useState } from 'react';
import { ArrowLeft, FileText, Eye, Clock } from 'lucide-react';
import Link from 'next/link';
import DataGrid, { Column } from '@/components/admin/DataGrid';
import Modal from '@/components/admin/Modal';
import ArticleForm from '@/components/admin/ArticleForm';
import { IArticle } from '@/models/Article';

interface ArticleData {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  category: string;
  tags: string[];
  author: { name: string; image?: string };
  status: string;
  publishedAt?: string;
  featured: boolean;
  readingTime: number;
  viewCount: number;
  active: boolean;
  createdAt: string;
  metaTitle?: string;
  metaDescription?: string;
}

const CATEGORY_LABELS: Record<string, string> = {
  actualites: 'Actualités',
  tutoriels: 'Tutoriels',
  coulisses: 'Coulisses',
  tendances: 'Tendances',
  techniques: 'Techniques',
  conseils: 'Conseils',
  autre: 'Autre',
};

const STATUS_LABELS: Record<string, { label: string; color: string }> = {
  draft: { label: 'Brouillon', color: 'bg-gray-100 text-gray-700' },
  published: { label: 'Publié', color: 'bg-green-100 text-green-700' },
  archived: { label: 'Archivé', color: 'bg-orange-100 text-orange-700' },
};

export default function BlogAdminPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState<ArticleData | null>(null);
  const [previewArticle, setPreviewArticle] = useState<ArticleData | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const columns: Column<ArticleData>[] = [
    {
      key: 'coverImage',
      label: 'Image',
      width: '100px',
      render: (article) =>
        article.coverImage ? (
          <div className="w-20 h-12 rounded overflow-hidden bg-gray-100">
            <img
              src={article.coverImage}
              alt={article.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
          </div>
        ) : (
          <div className="w-20 h-12 rounded bg-gray-100 flex items-center justify-center">
            <FileText className="h-5 w-5 text-gray-400" />
          </div>
        ),
    },
    {
      key: 'title',
      label: 'Titre',
      sortable: true,
      render: (article) => (
        <div>
          <p className="font-medium text-gray-900 line-clamp-1">{article.title}</p>
          <p className="text-xs text-gray-500 line-clamp-1">/blog/{article.slug}</p>
        </div>
      ),
    },
    {
      key: 'category',
      label: 'Catégorie',
      sortable: true,
      render: (article) => (
        <span className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full">
          {CATEGORY_LABELS[article.category] || article.category}
        </span>
      ),
    },
    {
      key: 'author.name',
      label: 'Auteur',
      render: (article) => (
        <span className="text-sm text-gray-600">{article.author?.name || 'Admin'}</span>
      ),
    },
    {
      key: 'status',
      label: 'Statut',
      sortable: true,
      render: (article) => {
        const status = STATUS_LABELS[article.status] || STATUS_LABELS.draft;
        return (
          <span className={`px-2 py-1 text-xs rounded-full ${status.color}`}>{status.label}</span>
        );
      },
    },
    {
      key: 'readingTime',
      label: 'Lecture',
      render: (article) => (
        <span className="text-sm text-gray-500 flex items-center gap-1">
          <Clock className="h-3 w-3" />
          {article.readingTime || 1} min
        </span>
      ),
    },
    {
      key: 'viewCount',
      label: 'Vues',
      sortable: true,
      render: (article) => (
        <span className="text-sm text-gray-500 flex items-center gap-1">
          <Eye className="h-3 w-3" />
          {article.viewCount || 0}
        </span>
      ),
    },
    {
      key: 'featured',
      label: 'Vedette',
      sortable: true,
      render: (article) => (
        <span
          className={`px-2 py-1 text-xs rounded-full ${
            article.featured ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-500'
          }`}
        >
          {article.featured ? '⭐ Oui' : 'Non'}
        </span>
      ),
    },
    {
      key: 'createdAt',
      label: 'Créé le',
      sortable: true,
      render: (article) => (
        <span className="text-sm text-gray-500">
          {new Date(article.createdAt).toLocaleDateString('fr-FR')}
        </span>
      ),
    },
  ];

  const filters = [
    {
      key: 'category',
      label: 'Catégorie',
      options: Object.entries(CATEGORY_LABELS).map(([value, label]) => ({ value, label })),
    },
    {
      key: 'status',
      label: 'Statut',
      options: Object.entries(STATUS_LABELS).map(([value, { label }]) => ({ value, label })),
    },
    {
      key: 'featured',
      label: 'Vedette',
      options: [{ value: 'true', label: 'Mis en avant' }],
    },
  ];

  const handleAdd = () => {
    setEditingArticle(null);
    setModalOpen(true);
  };

  const handleEdit = (article: ArticleData) => {
    setEditingArticle(article);
    setModalOpen(true);
  };

  const handleView = (article: ArticleData) => {
    setPreviewArticle(article);
  };

  const handleDelete = async (ids: string[]) => {
    const response = await fetch('/api/articles', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ids }),
    });

    if (!response.ok) {
      throw new Error('Erreur lors de la suppression');
    }

    setRefreshKey((k) => k + 1);
  };

  const handleSubmit = async (data: Partial<IArticle>) => {
    const url = editingArticle ? `/api/articles/${editingArticle._id}` : '/api/articles';
    const method = editingArticle ? 'PUT' : 'POST';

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
    setEditingArticle(null);
    setRefreshKey((k) => k + 1);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <Link
              href="/admin"
              className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Blog</h1>
              <p className="text-sm text-gray-500">Gérez vos articles de blog</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <DataGrid
          key={refreshKey}
          title="Articles"
          columns={columns}
          fetchUrl="/api/articles"
          onAdd={handleAdd}
          onEdit={handleEdit}
          onView={handleView}
          onDelete={handleDelete}
          filters={filters}
          searchPlaceholder="Rechercher un article..."
        />
      </main>

      {/* Modal Formulaire */}
      <Modal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingArticle(null);
        }}
        title={editingArticle ? "Modifier l'article" : 'Nouvel article'}
        size="xl"
      >
        <ArticleForm
          article={editingArticle}
          onSubmit={handleSubmit}
          onCancel={() => {
            setModalOpen(false);
            setEditingArticle(null);
          }}
        />
      </Modal>

      {/* Modal Aperçu */}
      <Modal
        isOpen={!!previewArticle}
        onClose={() => setPreviewArticle(null)}
        title="Aperçu de l'article"
        size="xl"
      >
        {previewArticle && (
          <article className="prose prose-green max-w-none">
            {previewArticle.coverImage && (
              <img
                src={previewArticle.coverImage}
                alt={previewArticle.title}
                className="w-full h-64 object-cover rounded-lg mb-6"
              />
            )}
            <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
              <span className="px-2 py-1 bg-blue-50 text-blue-700 rounded-full">
                {CATEGORY_LABELS[previewArticle.category] || previewArticle.category}
              </span>
              <span>Par {previewArticle.author?.name || 'Admin'}</span>
              <span>{previewArticle.readingTime || 1} min de lecture</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{previewArticle.title}</h1>
            {previewArticle.excerpt && (
              <p className="text-lg text-gray-600 italic mb-6">{previewArticle.excerpt}</p>
            )}
            <div className="whitespace-pre-wrap text-gray-700">{previewArticle.content}</div>
            {previewArticle.tags && previewArticle.tags.length > 0 && (
              <div className="mt-8 pt-4 border-t border-gray-200">
                <div className="flex flex-wrap gap-2">
                  {previewArticle.tags.map((tag, i) => (
                    <span key={i} className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </article>
        )}
      </Modal>
    </div>
  );
}
