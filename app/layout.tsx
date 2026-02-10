"use client"; // Obligatoire car on utilise un State
import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { usePathname, useRouter } from 'next/navigation'
import './globals.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [currentRole, setCurrentRole] = useState<'client' | 'institut' | 'admin'>('client');

  // Cette fonction gère le changement de mode et la redirection
  const handleRoleChange = (newRole: 'client' | 'institut' | 'admin') => {
    setCurrentRole(newRole);

    // Redirection vers le PREMIER élément de chaque Sidebar
    if (newRole === 'client') {
      router.push('/'); // Premier élément : Explorer
    } 
    else if (newRole === 'institut') {
      router.push('/dashboard/institut'); // Premier élément : Tableau de bord
    } 
    else if (newRole === 'admin') {
      router.push('/admin'); // Premier élément : Vue Globale
    }
  };

  return (
    <html lang="fr">
      <body className="flex">
        {/* Ta Sidebar unique qui reçoit le rôle */}
        <Sidebar userRole={currentRole} />

        <main className="flex-1 bg-gray-50 min-h-screen">
          {/* Ton Header qui reçoit la fonction de changement */}
          <Header currentRole={currentRole} onRoleChange={handleRoleChange} />
          
          <div className="p-8">
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}