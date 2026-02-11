"use client";
import React, { useEffect, useMemo, useState } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { usePathname, useRouter } from 'next/navigation';
import { Inter } from 'next/font/google';
import api from '../services/api';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

type UserRole = 'client' | 'institut' | 'admin';
type BackendRole = 'CLIENT' | 'INSTITUT' | 'ADMIN';

const mapRole = (role?: BackendRole): UserRole => {
  if (role === 'INSTITUT') return 'institut';
  if (role === 'ADMIN') return 'admin';
  return 'client';
};

const routeByRole = (role?: BackendRole) => {
  if (role === 'INSTITUT') return '/dashboard/institut';
  if (role === 'ADMIN') return '/admin';
  return '/';
};

const isRoleAllowedOnPath = (role: BackendRole | undefined, path: string) => {
  if (role === 'ADMIN') {
    return path.startsWith('/admin');
  }
  if (role === 'INSTITUT') {
    return (
      path.startsWith('/dashboard/institut') ||
      path.startsWith('/services') ||
      path.startsWith('/apprentis') ||
      path.startsWith('/planning')
    );
  }
  return (
    path === '/' ||
    path.startsWith('/instituts/') ||
    path.startsWith('/rendez-vous') ||
    path.startsWith('/historique')
  );
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const isAuthPage = pathname === '/login' || pathname === '/register';
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [role, setRole] = useState<UserRole>('client');
  const [userName, setUserName] = useState('');

  useEffect(() => {
    let mounted = true;

    const checkSession = async () => {
      try {
        const { data } = await api.get('/auth/me');
        const userRole = data?.user?.role as BackendRole | undefined;
        const sessionName = data?.user?.name || data?.user?.email || 'Utilisateur';

        if (!mounted) return;
        setRole(mapRole(userRole));
        setUserName(sessionName);

        if (isAuthPage) {
          router.replace(routeByRole(userRole));
          return;
        }

        if (!isRoleAllowedOnPath(userRole, pathname)) {
          router.replace(routeByRole(userRole));
          return;
        }
      } catch {
        if (!mounted) return;
        setUserName('');

        if (!isAuthPage) {
          router.replace('/login');
          return;
        }
      } finally {
        if (mounted) setIsCheckingAuth(false);
      }
    };

    checkSession();

    return () => {
      mounted = false;
    };
  }, [isAuthPage, pathname, router]);

  const mainClassName = useMemo(
    () => (isAuthPage ? 'min-h-screen bg-gray-50' : 'flex-1 bg-gray-50 min-h-screen'),
    [isAuthPage]
  );

  return (
    <html lang="fr" className={`${inter.variable}`}>
      <body className={isAuthPage ? 'min-h-screen' : 'min-h-screen flex'}>
        {!isAuthPage && <Sidebar userRole={role} />}

        <main className={mainClassName}>
          {!isAuthPage && <Header currentRole={role} userName={userName} />}
          {isCheckingAuth ? null : <div className="p-8">{children}</div>}
        </main>
      </body>
    </html>
  );
}
