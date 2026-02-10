"use client";
import React, { useState } from 'react';
import { Search, Mail, Trash2, User, Store, AlertTriangle } from 'lucide-react';

export default function UsersAdminPage() {
  // Liste filtrée : Uniquement Client et Institut
  const [users, setUsers] = useState([
    { id: 1, name: "Afi Mensah", email: "afi@gmail.com", role: "client", status: "Actif", date: "12/01/2026" },
    { id: 2, name: "Koffi Silva", email: "koffi.salon@outlook.tg", role: "institut", status: "Actif", date: "05/01/2026" },
    { id: 3, name: "Sika Lawson", email: "sika@yahoo.fr", role: "client", status: "Inactif", date: "20/12/2025" },
    { id: 4, name: "Espoir Agbano", email: "espoir@gmail.com", role: "client", status: "Actif", date: "25/01/2026" },
  ]);

  const [searchTerm, setSearchTerm] = useState("");

  // Fonction pour supprimer un utilisateur de la liste
  const handleDelete = (id: number) => {
    if(confirm("Voulez-vous vraiment supprimer cet utilisateur ? Cette action est irréversible.")) {
      setUsers(users.filter(user => user.id !== id));
    }
  };

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Base Utilisateurs</h1>
          <p className="text-gray-500 text-sm">Gestion des comptes Clients et Instituts du Togo.</p>
        </div>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Rechercher..." 
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl w-full md:w-64 outline-none focus:ring-2 focus:ring-indigo-500 transition"
          />
        </div>
      </div>

      {/* TABLEAU */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr className="text-xs font-bold text-gray-400 uppercase">
              <th className="px-6 py-4">Nom & Email</th>
              <th className="px-6 py-4">Type de compte</th>
              <th className="px-6 py-4">Date d'inscription</th>
              <th className="px-6 py-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {users.filter(u => u.name.toLowerCase().includes(searchTerm.toLowerCase())).map((user) => (
              <tr key={user.id} className="hover:bg-gray-50/50 transition group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                      user.role === 'institut' ? 'bg-blue-100 text-blue-600' : 'bg-pink-100 text-pink-600'
                    }`}>
                      {user.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-gray-800 text-sm">{user.name}</p>
                      <p className="text-xs text-gray-400">{user.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                    user.role === 'institut' 
                    ? 'bg-blue-50 text-blue-600' 
                    : 'bg-pink-50 text-pink-600'
                  }`}>
                    {user.role === 'institut' ? <Store size={12}/> : <User size={12}/>}
                    {user.role}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-500 font-medium">
                  {user.date}
                </td>
                <td className="px-6 py-4 text-right">
                  <button 
                    onClick={() => handleDelete(user.id)}
                    className="p-2.5 text-gray-300 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                    title="Supprimer l'utilisateur"
                  >
                    <Trash2 size={20} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* SI LA LISTE EST VIDE */}
        {users.length === 0 && (
          <div className="p-20 text-center">
            <AlertTriangle className="mx-auto text-gray-200 mb-4" size={48} />
            <p className="text-gray-400">Aucun utilisateur trouvé.</p>
          </div>
        )}
      </div>
    </div>
  );
}