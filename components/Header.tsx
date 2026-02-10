"use client";
import React from 'react';
import { Bell, UserCircle, ChevronDown } from 'lucide-react';

interface HeaderProps {
  currentRole: string;
  onRoleChange: (role: 'client' | 'institut' | 'admin') => void;
}

export default function Header({ currentRole, onRoleChange }: HeaderProps) {
  return (
    <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-8 shadow-sm">
      <div className="flex items-center gap-4">
        <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest">
          {currentRole} Space
        </h2>
        
        {/* Sélecteur de rôle pour la démo */}
        <select 
          value={currentRole}
          onChange={(e) => onRoleChange(e.target.value as any)}
          className="ml-4 p-1 text-xs border rounded bg-gray-50 text-pink-600 font-bold outline-none"
        >
          <option value="client">Mode Client</option>
          <option value="institut">Mode Institut</option>
          <option value="admin">Mode Admin</option>
        </select>
      </div>
      
      <div className="flex items-center gap-4">
        <button className="relative p-2 text-gray-400 hover:text-pink-600 transition">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        <div className="flex items-center gap-2 border-l pl-4 ml-2">
          <span className="text-sm font-semibold text-gray-700">Utilisateur Togo</span>
          <UserCircle size={24} className="text-gray-400" />
        </div>
      </div>
    </header>
  );
}