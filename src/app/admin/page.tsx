import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import Link from 'next/link';
import { LayoutDashboard, LogOut } from 'lucide-react';
import AdminDashboardClient from '@/components/admin/AdminDashboardClient';
import ThemeToggle from '@/components/ui/ThemeToggle';

export default async function AdminPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect('/login');
  }

  if (session.user.role !== 'admin') {
    redirect('/');
  }

  return (
    <div className="min-h-screen bg-surface-muted">
      {/* Header avec session et déconnexion */}
      <header className="bg-surface shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <LayoutDashboard className="h-8 w-8 text-brand" />
              <div>
                <h1 className="text-2xl font-bold text-fg">Dashboard Admin</h1>
                <p className="text-sm text-fg-subtle">Bienvenue, {session.user.name} !</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <ThemeToggle />
              <Link 
                href="/" 
                className="text-sm text-fg-muted hover:text-brand-hover transition-colors"
              >
                Voir le site
              </Link>
              <a 
                href="/api/auth/signout" 
                className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 text-white text-sm font-semibold rounded-lg hover:bg-red-700 transition-colors"
              >
                <LogOut className="h-4 w-4" />
                Déconnexion
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Contenu du dashboard (composant client) */}
      <AdminDashboardClient />
    </div>
  );
}
