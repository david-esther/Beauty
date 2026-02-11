"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShieldCheck, Store, Users } from 'lucide-react';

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
      <Link href="/admin/validation" className={`flex flex-col items-center gap-1 transition-all ${
          isActive('/admin/validation') ? 'text-indigo-400' : 'text-slate-400'
        }`}>
        <Store size={24} strokeWidth={isActive('/admin/validation') ? 3 : 2} />
        <span className="text-xs font-bold">Validation</span>
      </Link>

      {/* Gestion de tous les utilisateurs (Clients + Chefs) */}
      <Link href="/admin/users" className={`flex flex-col items-center gap-1 transition-all ${
          isActive('/admin/users') ? 'text-indigo-400' : 'text-slate-400'
        }`}>
        <Users size={24} strokeWidth={isActive('/admin/users') ? 3 : 2} />
        <span className="text-xs font-bold">Comptes</span>
      </Link>
    </nav>
  );
}
