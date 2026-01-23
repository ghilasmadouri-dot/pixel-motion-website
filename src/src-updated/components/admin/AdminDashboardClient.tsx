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
  FolderOpen,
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

export default function AdminDashboardClient() {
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
      color: 'bg-orange-500',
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
      color: 'bg-purple-500',
      link: '/admin/categories',
      details: [
        { label: 'Actives', value: stats.categories.active },
        { label: 'Inactives', value: stats.categories.inactive },
      ],
    },
    {
      title: 'Total Vues',
      value: stats.videos.totalViews.toLocaleString(),
      icon: Eye,
      color: 'bg-green-500',
      link: '/admin/portfolio',
    },
  ];

  const quickActions = [
    {
      name: 'Portfolio',
      href: '/admin/portfolio',
      icon: FolderOpen,
      description: 'Gérer les vidéos',
      color: 'from-green-600 to-green-700',
    },
    {
      name: 'Blog',
      href: '/admin/blog',
      icon: FileText,
      description: 'Gérer les articles',
      color: 'from-orange-500 to-orange-600',
    },
    {
      name: 'Catégories',
      href: '/admin/categories',
      icon: Tag,
      description: 'Gérer les catégories',
      color: 'from-purple-500 to-purple-600',
    },
  ];

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Statistiques principales */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-12">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.title}
              href={card.link}
              className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${card.color}`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <TrendingUp className="h-5 w-5 text-green-500" />
              </div>
              <h3 className="text-sm font-medium text-gray-600 mb-1">{card.title}</h3>
              <p className="text-3xl font-bold text-gray-900">{card.value}</p>
              {card.details && (
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="flex justify-between text-sm">
                    {card.details.map((detail) => (
                      <div key={detail.label}>
                        <span className="text-gray-500">{detail.label}: </span>
                        <span className="font-medium text-gray-900">{detail.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </Link>
          );
        })}
      </div>

      {/* Top catégories et activité récente */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
        {/* Top catégories */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-3 mb-6">
            <BarChart3 className="h-6 w-6 text-purple-600" />
            <h2 className="text-lg font-semibold text-gray-900">
              Top 5 catégories populaires
            </h2>
          </div>
          <div className="space-y-4">
            {stats.categories.mostUsed.length > 0 ? (
              stats.categories.mostUsed.map((category, index) => {
                const maxCount = stats.categories.mostUsed[0].count;
                const percentage = (category.count / maxCount) * 100;
                return (
                  <div key={category.name}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: category.color || '#10b981' }}
                        />
                        <span className="text-sm font-medium text-gray-700">
                          {category.name}
                        </span>
                      </div>
                      <span className="text-sm text-gray-500">
                        {category.count} {category.count > 1 ? 'vidéos' : 'vidéo'}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="h-2 rounded-full transition-all"
                        style={{
                          width: `${percentage}%`,
                          backgroundColor: category.color || '#10b981',
                        }}
                      />
                    </div>
                  </div>
                );
              })
            ) : (
              <p className="text-sm text-gray-500 text-center py-8">
                Aucune catégorie utilisée pour le moment
              </p>
            )}
          </div>
        </div>

        {/* Activité récente */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-3 mb-6">
            <Activity className="h-6 w-6 text-blue-600" />
            <h2 className="text-lg font-semibold text-gray-900">Activité récente</h2>
          </div>
          <div className="space-y-4">
            {stats.recentActivity.length > 0 ? (
              stats.recentActivity.map((activity, index) => {
                const icons = {
                  video: Video,
                  article: FileText,
                  category: Tag,
                };
                const colors = {
                  video: 'text-blue-600 bg-blue-50',
                  article: 'text-orange-600 bg-orange-50',
                  category: 'text-purple-600 bg-purple-50',
                };
                const Icon = icons[activity.type];
                const colorClass = colors[activity.type];

                return (
                  <div key={index} className="flex items-start gap-3">
                    <div className={`p-2 rounded-lg ${colorClass}`}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-900 font-medium truncate">
                        {activity.title}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {activity.action === 'created' ? 'Créé' : 'Modifié'} le{' '}
                        {new Date(activity.date).toLocaleDateString('fr-FR', {
                          day: 'numeric',
                          month: 'short',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>
                  </div>
                );
              })
            ) : (
              <p className="text-sm text-gray-500 text-center py-8">
                Aucune activité récente
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Actions rapides */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">Actions rapides</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <Link
                key={action.name}
                href={action.href}
                className={`group relative overflow-hidden rounded-lg bg-gradient-to-br ${action.color} p-6 text-white hover:shadow-lg transition-all`}
              >
                <div className="flex items-center gap-4">
                  <Icon className="h-8 w-8 opacity-90 group-hover:scale-110 transition-transform" />
                  <div>
                    <h3 className="text-lg font-semibold">{action.name}</h3>
                    <p className="text-sm opacity-90">{action.description}</p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}
