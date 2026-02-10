"use client";
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Users, Scissors, Calendar, ShieldCheck, Search, History } from 'lucide-react';

interface SidebarProps {
  userRole: 'client' | 'institut' | 'admin';
}

export default function Sidebar({ userRole }: SidebarProps) {
  const pathname = usePathname();

  // On stocke le COMPOSANT (ex: Search) et non l'élément (ex: <Search />)
  const menus = {
    client: [
      { name: 'Explorer', icon: Search, href: '/' },
      { name: 'Mes Rendez-vous', icon: Calendar, href: '/rendez-vous' },
      { name: 'Mon Historique', icon: History, href: '/historique' },
    ],
    institut: [
      { name: 'Tableau de bord', icon: LayoutDashboard, href: '/dashboard/institut' },
      { name: 'Mes Apprentis', icon: Users, href: '/apprentis' },
      { name: 'Services & Tarifs', icon: Scissors, href: '/services' },
      { name: 'Planning RDV', icon: Calendar, href: '/planning' },
    ],
    admin: [
      { name: 'Vue Globale', icon: LayoutDashboard, href: '/admin' },
      { name: 'Valider Instituts', icon: ShieldCheck, href: '/admin/validation' },
      { name: 'Utilisateurs', icon: Users, href: '/admin/users' },
    ]
  };

  const activeMenu = menus[userRole];

  return (
    <div className="w-64 h-full bg-white border-r border-gray-100 flex flex-col p-6 shrink-0">
      <div className="mb-10 px-2">
         <span className="text-2xl font-bold text-pink-600 italic">Beauty</span>
         <span className="text-2xl font-bold text-gray-800">Center</span>
         <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">{userRole} Space</p>
      </div>

      <nav className="flex-1 space-y-2">
        {activeMenu.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon; // On extrait le composant pour l'utiliser comme une balise

          return (
            <Link 
              key={item.name} 
              href={item.href} 
              className={`flex items-center gap-3 p-3 rounded-xl transition-all ${
                isActive 
                ? 'bg-pink-50 text-pink-600 font-bold shadow-sm border-r-4 border-pink-600' 
                : 'text-gray-600 hover:bg-gray-50 hover:text-pink-600 font-medium'
              }`}
            >
              {/* Plus de soulignement ici ! On passe strokeWidth normalement */}
              <Icon size={20} strokeWidth={isActive ? 3 : 2} />
              <span className="font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}