"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import { UserCircle, LogOut } from 'lucide-react';
import api from '../services/api';

interface HeaderProps {
  currentRole: string;
  userName?: string;
}

export default function Header({ currentRole, userName }: HeaderProps) {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await api.post('/auth/logout');
    } catch {
      // Ignore logout API error and force local redirect
    } finally {
      router.replace('/login');
    }
  };

  return (
    <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-8 shadow-sm">
      <div className="flex items-center gap-4">
        <h2 className="text-sm font-bold text-slate-600 uppercase tracking-widest">
          {currentRole} Space
        </h2>
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-3 py-2 text-sm font-semibold text-slate-700 hover:text-red-700 hover:bg-red-50 rounded-lg transition"
          title="Se deconnecter"
        >
          <LogOut size={16} />
          Deconnexion
        </button>

        <div className="flex items-center gap-2 border-l border-slate-200 pl-4 ml-2">
          <span className="text-sm font-semibold text-slate-800">{userName || 'Utilisateur'}</span>
          <UserCircle size={24} className="text-slate-500" />
        </div>
      </div>
    </header>
  );
}
