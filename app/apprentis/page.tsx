"use client";
import React, { useState } from 'react';
import { UserPlus, Mail, Phone, GraduationCap, X } from 'lucide-react';

export default function ApprentisPage() {
  // 1. État pour la liste des apprentis
  const [apprentis, setApprentis] = useState([
    { id: 1, nom: "Abla Amétépé", specialite: "Tresses & Greffes", telephone: "+228 91 22 33 44", status: "Confirmé" },
    { id: 2, nom: "Kodjo Dossou", specialite: "Coupe Homme", telephone: "+228 90 11 22 33", status: "En formation" },
  ]);

  // 2. État pour afficher/cacher le formulaire
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="space-y-8">
      {/* HEADER DE LA PAGE */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Mes Apprentis</h1>
          <p className="text-gray-500 text-sm">Gérez l'équipe de votre institut et leurs spécialités.</p>
        </div>
        <button 
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-xl hover:bg-blue-700 transition shadow-lg shadow-blue-100 font-bold"
        >
          <UserPlus size={20} />
          Ajouter un apprenti
        </button>
      </div>

      {/* GRILLE DES APPRENTIS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {apprentis.map((app) => (
          <div key={app.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-xl">
                {app.nom.charAt(0)}
              </div>
              <div>
                <h3 className="font-bold text-gray-800">{app.nom}</h3>
                <span className="text-xs bg-gray-100 text-gray-500 px-2 py-1 rounded-md font-semibold">{app.status}</span>
              </div>
            </div>
            
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <GraduationCap size={16} className="text-gray-400" />
                <span>{app.specialite}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={16} className="text-gray-400" />
                <span>{app.telephone}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL / FORMULAIRE D'AJOUT (S'affiche quand on clique sur le bouton) */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-md rounded-3xl p-8 shadow-2xl relative animate-in fade-in zoom-in duration-200">
            <button 
              onClick={() => setShowForm(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X size={24} />
            </button>

            <h2 className="text-xl font-bold text-gray-800 mb-6">Nouvel Apprenti</h2>
            
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Nom complet</label>
                <input type="text" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Spécialité</label>
                <select className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Coiffure Dame</option>
                  <option>Manucure / Pédicure</option>
                  <option>Maquillage</option>
                  <option>Esthétique</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Téléphone</label>
                <input type="tel"  className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" />
              </div>

              <button 
                type="button"
                onClick={() => setShowForm(false)}
                className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition mt-4"
              >
                Enregistrer l'apprenti
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}