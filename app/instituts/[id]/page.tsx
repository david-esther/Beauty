"use client";
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { MapPin, Phone, User, Clock, Calendar } from 'lucide-react';

export default function DetailInstitut() {
  const { id } = useParams(); // Récupère l'ID MongoDB de l'URL
  const [institute, setInstitute] = useState<any>(null);

  useEffect(() => {
    // On va chercher les vraies données du backend pour CET institut
    fetch(`http://localhost:5000/api/institutes/${id}`)
      .then(res => res.json())
      .then(data => setInstitute(data));
  }, [id]);

  if (!institute) return <div className="p-20 text-center">Chargement des détails...</div>;

  return (
    <div className="min-h-screen bg-white">
      {/* Image de couverture */}
      <div className="h-72 w-full relative">
        <img src={institute.image} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-6 left-6 text-white">
          <h1 className="text-3xl font-black">{institute.name}</h1>
          <div className="flex items-center gap-2 opacity-90">
            <MapPin size={16} /> <span className="text-sm">{institute.address}</span>
          </div>
        </div>
      </div>

      <div className="p-6 max-w-4xl mx-auto space-y-10">
        {/* Section Services */}
        <section>
          <h2 className="text-xl font-bold mb-4">Services disponibles</h2>
          <div className="grid gap-4">
            {/* On bouclera ici sur les services du backend plus tard */}
            <div className="flex justify-between items-center p-5 bg-gray-50 rounded-[2rem] border border-gray-100">
              <div>
                <p className="font-bold">Coiffure Simple</p>
                <p className="text-sm text-gray-500">45 min • 5000 FCFA</p>
              </div>
              <button className="bg-pink-600 text-white px-6 py-2 rounded-full font-bold">Choisir</button>
            </div>
          </div>
        </section>

        {/* Section Apprentis */}
        <section>
          <h2 className="text-xl font-bold mb-4">Nos Experts</h2>
          <div className="flex gap-6 overflow-x-auto pb-4">
             <div className="text-center min-w-[80px]">
                <div className="w-16 h-16 bg-pink-100 rounded-full mx-auto mb-2 flex items-center justify-center text-pink-600"><User /></div>
                <p className="text-sm font-bold">Amina</p>
             </div>
             {/* ... autres apprentis */}
          </div>
        </section>

        {/* Bouton de réservation final */}
        <button className="w-full bg-black text-white py-5 rounded-[2rem] font-black text-lg flex items-center justify-center gap-3">
          <Calendar /> Confirmer le Rendez-vous
        </button>
      </div>
    </div>
  );
}