'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Video,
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
    type: 'video' | 'category';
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
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand" />
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="text-center py-12">
        <p className="text-fg-subtle">Impossible de charger les statistiques</p>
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
      color: 'bg-green-600',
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
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 mb-12">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.title}
              href={card.link}
              className="bg-surface rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${card.color}`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <TrendingUp className="h-5 w-5 text-brand" />
              </div>
              <h3 className="text-sm font-medium text-fg-muted mb-1">{card.title}</h3>
              <p className="text-3xl font-bold text-fg">{card.value}</p>
              {card.details && (
                <div className="mt-4 pt-4 border-t border-line">
                  <div className="flex justify-between text-sm">
                    {card.details.map((detail) => (
                      <div key={detail.label}>
                        <span className="text-fg-subtle">{detail.label}: </span>
                        <span className="font-medium text-fg">{detail.value}</span>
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
        <div className="bg-surface rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-3 mb-6">
            <BarChart3 className="h-6 w-6 text-purple-600 dark:text-purple-300" />
            <h2 className="text-lg font-semibold text-fg">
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
                        <span className="text-sm font-medium text-fg-muted">
                          {category.name}
                        </span>
                      </div>
                      <span className="text-sm text-fg-subtle">
                        {category.count} {category.count > 1 ? 'vidéos' : 'vidéo'}
                      </span>
                    </div>
                    <div className="w-full bg-line rounded-full h-2">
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
              <p className="text-sm text-fg-subtle text-center py-8">
                Aucune catégorie utilisée pour le moment
              </p>
            )}
          </div>
        </div>

        {/* Activité récente */}
        <div className="bg-surface rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-3 mb-6">
            <Activity className="h-6 w-6 text-blue-600 dark:text-blue-300" />
            <h2 className="text-lg font-semibold text-fg">Activité récente</h2>
          </div>
          <div className="space-y-4">
            {stats.recentActivity.length > 0 ? (
              stats.recentActivity.map((activity, index) => {
                const icons = {
                  video: Video,
                  category: Tag,
                };
                const colors = {
                  video: 'text-blue-600 dark:text-blue-300 bg-blue-50 dark:bg-blue-500/15',
                  category: 'text-purple-600 dark:text-purple-300 bg-purple-50 dark:bg-purple-500/15',
                };
                const Icon = icons[activity.type];
                const colorClass = colors[activity.type];

                return (
                  <div key={index} className="flex items-start gap-3">
                    <div className={`p-2 rounded-lg ${colorClass}`}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-fg font-medium truncate">
                        {activity.title}
                      </p>
                      <p className="text-xs text-fg-subtle mt-1">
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
              <p className="text-sm text-fg-subtle text-center py-8">
                Aucune activité récente
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Actions rapides */}
      <div className="bg-surface rounded-lg shadow-sm p-6">
        <h2 className="text-lg font-semibold text-fg mb-6">Actions rapides</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
