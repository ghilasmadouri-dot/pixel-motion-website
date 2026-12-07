// app/admin/layout.tsx
// Protège toutes les pages de l'espace admin, côté serveur.
// La session est vérifiée avec getServerSession, exactement comme les routes API :
// le middleware Edge utilisé auparavant ne lisait pas la session en production.
import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { isAdminSession } from '@/lib/security';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);

  if (!isAdminSession(session)) {
    redirect('/login?callbackUrl=%2Fadmin');
  }

  return <>{children}</>;
}
