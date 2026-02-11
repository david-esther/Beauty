"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, Calendar, History, User } from 'lucide-react';

export default function BottomNav() {
  const pathname = usePathname();

  // Fonction pour vérifier si le lien est actif
  const isActive = (path: string) => pathname === path;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-6 py-3 flex justify-between items-center md:hidden">
      {/* Bouton Explorer */}
      <Link href="/" className={`flex flex-col items-center gap-1 transition-colors ${
          isActive('/') ? 'text-pink-600' : 'text-gray-400'
        }`}>
        <Search size={24} strokeWidth={isActive('/') ? 3 : 2} />
        <span className="text-xs font-bold">Explorer</span>
      </Link>

      {/* Bouton Rendez-vous */}
      <Link href="/rendez-vous" className={`flex flex-col items-center gap-1 transition-colors ${
          isActive('/rendez-vous') ? 'text-pink-600' : 'text-gray-400'
        }`}>
        <Calendar size={24} strokeWidth={isActive('/rendez-vous') ? 3 : 2} />
        <span className="text-xs font-bold">RDV</span>
      </Link>

      {/* Bouton Historique */}
      <Link href="/historique" className={`flex flex-col items-center gap-1 transition-colors ${
          isActive('/historique') ? 'text-pink-600' : 'text-gray-400'
        }`}>
        <History size={24} strokeWidth={isActive('/historique') ? 3 : 2} />
        <span className="text-xs font-bold">Historique</span>
      </Link>
    </nav>
  );
}