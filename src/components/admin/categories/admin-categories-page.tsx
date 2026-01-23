/**
 * Chemin: src/app/admin/categories/page.tsx
 */

'use client';

import { useState } from 'react';
import DataGrid, { Column } from '@/components/admin/DataGrid';
import CategoryForm from '@/components/admin/CategoryForm';

interface Category {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  color?: string;
  icon?: string;
  order: number;
  isActive: boolean;
  videoCount?: number;
  createdAt: string;
  updatedAt: string;
}

export default function CategoriesPage() {
  const [showForm, setShowForm] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const columns: Column<Category>[] = [
    {
      key: 'name',
      label: 'Nom',
      sortable: true,
      width: '20%',
      render: (category) => (
        <div className="flex items-center gap-3">
          <div
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: category.color || '#10b981' }}
          />
          <span className="font-medium">{category.name}</span>
        </div>
      ),
    },
    {
      key: 'slug',
      label: 'Slug',
      sortable: true,
      width: '15%',
      render: (category) => (
        <code className="text-xs bg-gray-100 px-2 py-1 rounded">{category.slug}</code>
      ),
    },
    {
      key: 'description',
      label: 'Description',
      width: '25%',
      render: (category) => (
        <span className="text-sm text-gray-600 line-clamp-2">
          {category.description || '-'}
        </span>
      ),
    },
    {
      key: 'videoCount',
      label: 'Vidéos',
      sortable: true,
      width: '10%',
      render: (category) => (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
          {category.videoCount || 0}
        </span>
      ),
    },
    {
      key: 'order',
      label: 'Ordre',
      sortable: true,
      width: '10%',
    },
    {
      key: 'isActive',
      label: 'Statut',
      sortable: true,
      width: '10%',
      render: (category) => (
        <span
          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
            category.isActive
              ? 'bg-green-100 text-green-800'
              : 'bg-gray-100 text-gray-800'
          }`}
        >
          {category.isActive ? 'Active' : 'Inactive'}
        </span>
      ),
    },
    {
      key: 'createdAt',
      label: 'Créé le',
      sortable: true,
      width: '10%',
      render: (category) => new Date(category.createdAt).toLocaleDateString('fr-FR'),
    },
  ];

  const handleAdd = () => {
    setSelectedCategory(null);
    setShowForm(true);
  };

  const handleEdit = (category: Category) => {
    setSelectedCategory(category);
    setShowForm(true);
  };

  const handleDelete = async (ids: string[]) => {
    const promises = ids.map((id) =>
      fetch(`/api/categories/${id}`, { method: 'DELETE' })
    );

    const responses = await Promise.all(promises);
    const results = await Promise.all(responses.map((r) => r.json()));

    const failed = results.filter((r) => !r.success);
    if (failed.length > 0) {
      throw new Error(failed[0].message);
    }
  };

  const handleFormSuccess = () => {
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <div className="max-w-7xl mx-auto">
      <DataGrid
        key={refreshKey}
        title="Catégories"
        columns={columns}
        fetchUrl="/api/categories"
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        filters={[
          {
            key: 'isActive',
            label: 'Statut',
            options: [
              { value: 'true', label: 'Actives' },
              { value: 'false', label: 'Inactives' },
            ],
          },
        ]}
        searchPlaceholder="Rechercher une catégorie..."
      />

      {showForm && (
        <CategoryForm
          category={selectedCategory}
          onClose={() => {
            setShowForm(false);
            setSelectedCategory(null);
          }}
          onSuccess={handleFormSuccess}
        />
      )}
    </div>
  );
}
