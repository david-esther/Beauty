"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShieldCheck, Store, Users, BarChart3, Settings } from 'lucide-react';

export default function AdminNav() {
  const pathname = usePathname();
  const isActive = (path: string) => pathname === path;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-slate-900 text-white px-6 py-3 flex justify-between items-center z-50">
      {/* Gestion globale / Dashboard Admin */}
      <Link href="/admin" className={`flex flex-col items-center gap-1 transition-all ${
          isActive('/admin') ? 'text-indigo-400' : 'text-slate-400'
        }`}>
        <ShieldCheck size={24} strokeWidth={isActive('/admin') ? 3 : 2} />
        <span className="text-xs font-bold">Admin</span>
      </Link>

      {/* Liste de tous les Instituts du Togo */}
      <Link href="/admin/instituts" className={`flex flex-col items-center gap-1 transition-all ${
          isActive('/admin/instituts') ? 'text-indigo-400' : 'text-slate-400'
        }`}>
        <Store size={24} strokeWidth={isActive('/admin/instituts') ? 3 : 2} />
        <span className="text-xs font-bold">Salons</span>
      </Link>

      {/* Gestion de tous les utilisateurs (Clients + Chefs) */}
      <Link href="/admin/utilisateurs" className={`flex flex-col items-center gap-1 transition-all ${
          isActive('/admin/utilisateurs') ? 'text-indigo-400' : 'text-slate-400'
        }`}>
        <Users size={24} strokeWidth={isActive('/admin/utilisateurs') ? 3 : 2} />
        <span className="text-xs font-bold">Comptes</span>
      </Link>

      {/* Statistiques de la plateforme */}
      <Link href="/admin/stats" className={`flex flex-col items-center gap-1 transition-all ${
          isActive('/admin/stats') ? 'text-indigo-400' : 'text-slate-400'
        }`}>
        <BarChart3 size={24} strokeWidth={isActive('/admin/stats') ? 3 : 2} />
        <span className="text-xs font-bold">Stats</span>
      </Link>
    </nav>
  );
}