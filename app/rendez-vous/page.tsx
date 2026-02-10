"use client";
import { Calendar, Clock, MapPin, XCircle } from 'lucide-react';
import Link from 'next/link';

export default function AppointmentPage() {
  // Simuler les RDV à venir
  const upcoming = [
    { id: 1, salon: "Espace Elégance", service: "Coiffure Homme", date: "30 Janvier 2026", time: "15:30", price: "3000 FCFA" },
  ];

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8">Mes Rendez-vous</h1>
      {upcoming.length > 0 ? (
        upcoming.map(rdv => (
          <div key={rdv.id} className="bg-white rounded-2xl p-6 shadow-lg border-t-4 border-pink-500 mb-4">
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-xl font-bold text-gray-800">{rdv.salon}</h2>
                <p className="text-pink-600 font-medium">{rdv.service}</p>
              </div>
              <span className="bg-pink-50 text-pink-700 px-3 py-1 rounded-full text-sm font-bold">
                Confirmé
              </span>
            </div>
            
            <div className="mt-4 grid grid-cols-2 gap-4 text-gray-600">
              <div className="flex items-center gap-2"><Calendar size={18}/> {rdv.date}</div>
              <div className="flex items-center gap-2"><Clock size={18}/> {rdv.time}</div>
            </div>

            <div className="mt-6 flex gap-3">
              <button className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-red-50 hover:text-red-600 transition">
                <XCircle size={18}/> Annuler
              </button>
            </div>
          </div>
        ))
      ) : (
        <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed">
          <p className="text-gray-500">Vous n'avez aucun rendez-vous prévu.</p>
          <Link href="/" className="text-pink-600 font-bold mt-2 block">Prendre un rendez-vous</Link>
        </div>
      )}
    </div>
  );
}