import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import Link from 'next/link';
import { 
  LayoutDashboard, 
  Users, 
  Briefcase, 
  FileText, 
  Settings, 
  LogOut,
  BarChart3,
  Mail,
  FolderOpen
} from 'lucide-react';

export default async function AdminPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect('/login');
  }

  if (session.user.role !== 'admin') {
    redirect('/');
  }

  const stats = [
    { name: 'Projets actifs', value: '12', icon: Briefcase, color: 'bg-green-500' },
    { name: 'Articles de blog', value: '8', icon: FileText, color: 'bg-orange-500' },
    { name: 'Messages reçus', value: '24', icon: Mail, color: 'bg-blue-500' },
    { name: 'Visiteurs ce mois', value: '1,234', icon: BarChart3, color: 'bg-purple-500' },
  ];

  const quickActions = [
    { 
      name: 'Portfolio', 
      href: '/admin/portfolio', 
      icon: FolderOpen, 
      description: 'Gérer les projets',
      color: 'from-green-600 to-green-700'
    },
    { 
      name: 'Blog', 
      href: '/admin/blog', 
      icon: FileText, 
      description: 'Gérer les articles',
      color: 'from-orange-500 to-orange-600'
    },
    { 
      name: 'Utilisateurs', 
      href: '/admin/users', 
      icon: Users, 
      description: 'Gérer les comptes',
      color: 'from-blue-500 to-blue-600'
    },
    { 
      name: 'Paramètres', 
      href: '/admin/settings', 
      icon: Settings, 
      description: 'Configuration',
      color: 'from-gray-600 to-gray-700'
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <LayoutDashboard className="h-8 w-8 text-green-600" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Dashboard Admin</h1>
                <p className="text-sm text-gray-500">Bienvenue, {session.user.name} !</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/" className="text-sm text-gray-600 hover:text-green-600 transition-colors">
                Voir le site
              </Link>
              <a href="/api/auth/signout" className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 text-white text-sm font-semibold rounded-lg hover:bg-red-500 transition-colors">
                <LogOut className="h-4 w-4" />
                Déconnexion
              </a>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-12">
          {stats.map((stat) => (
            <div key={stat.name} className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                </div>
                <div className={`${stat.color} rounded-full p-3`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mb-12">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Actions rapides</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {quickActions.map((action) => (
              <Link key={action.name} href={action.href} className="group relative bg-white rounded-lg shadow-sm p-6 hover:shadow-lg transition-all overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${action.color} opacity-0 group-hover:opacity-10 transition-opacity`} />
                <div className="relative">
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br ${action.color} mb-4`}>
                    <action.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">{action.name}</h3>
                  <p className="text-sm text-gray-600">{action.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Activité récente</h2>
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
              <div className="flex-shrink-0 w-2 h-2 bg-green-500 rounded-full mt-2"></div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Nouveau message reçu</p>
                <p className="text-sm text-gray-600">Contact depuis le formulaire du site</p>
                <p className="text-xs text-gray-400 mt-1">Il y a 2 heures</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
              <div className="flex-shrink-0 w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Projet mis à jour</p>
                <p className="text-sm text-gray-600">Modification du portfolio &quot;VIBES TV&quot;</p>
                <p className="text-xs text-gray-400 mt-1">Hier à 15h30</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
              <div className="flex-shrink-0 w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Nouvel article publié</p>
                <p className="text-sm text-gray-600">&quot;Les tendances du motion design en 2025&quot;</p>
                <p className="text-xs text-gray-400 mt-1">Il y a 3 jours</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}