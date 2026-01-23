/**
 * Chemin: src/app/admin/page.tsx (Dashboard)
 */

'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Video,
  FileText,
  Eye,
  TrendingUp,
  BarChart3,
  Tag,
  Activity,
} from 'lucide-react';

interface Stats {
  videos: {
    total: number;
    published: number;
    draft: number;
    archived: number;
    totalViews: number;
  };
  articles: {
    total: number;
    published: number;
    draft: number;
    archived: number;
  };
  categories: {
    total: number;
    active: number;
    inactive: number;
    mostUsed: {
      name: string;
      count: number;
      color?: string;
    }[];
  };
  recentActivity: {
    type: 'video' | 'article' | 'category';
    title: string;
    action: 'created' | 'updated';
    date: string;
  }[];
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/admin/stats');
      const data = await response.json();
      if (data.success) {
        setStats(data.data);
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600" />
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Impossible de charger les statistiques</p>
      </div>
    );
  }

  const statCards = [
    {
      title: 'Vidéos',
      value: stats.videos.total,
      icon: Video,
      color: 'bg-blue-500',
      link: '/admin/portfolio',
      details: [
        { label: 'Publiées', value: stats.videos.published },
        { label: 'Brouillons', value: stats.videos.draft },
      ],
    },
    {
      title: 'Articles',
      value: stats.articles.total,
      icon: FileText,
      color: 'bg-purple-500',
      link: '/admin/blog',
      details: [
        { label: 'Publiés', value: stats.articles.published },
        { label: 'Brouillons', value: stats.articles.draft },
      ],
    },
    {
      title: 'Catégories',
      value: stats.categories.total,
      icon: Tag,
      color: 'bg-green-500',
      link: '/admin/categories',
      details: [
        { label: 'Actives', value: stats.categories.active },
        { label: 'Inactives', value: stats.categories.inactive },
      ],
    },
    {
      title: 'Vues totales',
      value: stats.videos.totalViews.toLocaleString('fr-FR'),
      icon: Eye,
      color: 'bg-orange-500',
      link: '/admin/portfolio',
      details: [],
    },
  ];

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Tableau de bord</h1>
        <p className="text-gray-600 mt-1">Vue d'ensemble de votre contenu</p>
      </div>

      {/* Cartes de statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.title}
              href={card.link}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`${card.color} p-3 rounded-lg`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <TrendingUp className="h-5 w-5 text-green-500" />
              </div>
              <h3 className="text-gray-600 text-sm font-medium mb-1">{card.title}</h3>
              <p className="text-2xl font-bold text-gray-900 mb-3">{card.value}</p>
              {card.details.length > 0 && (
                <div className="flex gap-4 text-xs text-gray-500">
                  {card.details.map((detail) => (
                    <span key={detail.label}>
                      {detail.label}: <strong>{detail.value}</strong>
                    </span>
                  ))}
                </div>
              )}
            </Link>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Catégories les plus utilisées */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-green-600" />
              Catégories populaires
            </h2>
            <Link
              href="/admin/categories"
              className="text-sm text-green-600 hover:text-green-700"
            >
              Voir tout →
            </Link>
          </div>

          {stats.categories.mostUsed.length > 0 ? (
            <div className="space-y-3">
              {stats.categories.mostUsed.map((category, index) => (
                <div key={category.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-3 flex-1">
                    <div className="flex items-center justify-center w-8 h-8 bg-gray-100 rounded-lg text-sm font-semibold text-gray-600">
                      {index + 1}
                    </div>
                    <div className="flex items-center gap-2 flex-1">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: category.color || '#10b981' }}
                      />
                      <span className="font-medium text-gray-900">{category.name}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="bg-gray-100 rounded-full h-2 w-24">
                      <div
                        className="bg-green-500 h-2 rounded-full"
                        style={{
                          width: `${Math.min((category.count / stats.videos.total) * 100, 100)}%`,
                        }}
                      />
                    </div>
                    <span className="text-sm font-semibold text-gray-700 w-8 text-right">
                      {category.count}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500 py-8">Aucune donnée disponible</p>
          )}
        </div>

        {/* Activité récente */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Activity className="h-5 w-5 text-green-600" />
              Activité récente
            </h2>
          </div>

          {stats.recentActivity.length > 0 ? (
            <div className="space-y-4">
              {stats.recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div
                    className={`p-2 rounded-lg ${
                      activity.type === 'video'
                        ? 'bg-blue-100'
                        : activity.type === 'article'
                        ? 'bg-purple-100'
                        : 'bg-green-100'
                    }`}
                  >
                    {activity.type === 'video' ? (
                      <Video className="h-4 w-4 text-blue-600" />
                    ) : activity.type === 'article' ? (
                      <FileText className="h-4 w-4 text-purple-600" />
                    ) : (
                      <Tag className="h-4 w-4 text-green-600" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {activity.title}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {activity.action === 'created' ? 'Créé' : 'Modifié'} •{' '}
                      {new Date(activity.date).toLocaleDateString('fr-FR')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500 py-8">Aucune activité récente</p>
          )}
        </div>
      </div>

      {/* Actions rapides */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Actions rapides</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link
            href="/admin/portfolio"
            className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition-all"
          >
            <Video className="h-5 w-5 text-green-600" />
            <span className="font-medium text-gray-900">Ajouter une vidéo</span>
          </Link>
          <Link
            href="/admin/blog"
            className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition-all"
          >
            <FileText className="h-5 w-5 text-green-600" />
            <span className="font-medium text-gray-900">Créer un article</span>
          </Link>
          <Link
            href="/admin/categories"
            className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition-all"
          >
            <Tag className="h-5 w-5 text-green-600" />
            <span className="font-medium text-gray-900">Gérer les catégories</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
