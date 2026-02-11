"use client";
import { useState, useEffect } from 'react';
import SearchFilter from '../components/SearchFilter';
import InstituteCard from '../components/InstituteCard';
import { ArrowLeft, Loader2 } from 'lucide-react';
import api from '../services/api';

interface Institute {
  id?: string;
  _id?: string;
  name: string;
  category?: string;
  address?: string;
  image?: string;
  logo?: string;
}

export default function Home() {
  const [institutes, setInstitutes] = useState<Institute[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showCategories, setShowCategories] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchInstitutes = async () => {
      setLoading(true);
      try {
        const endpoint = selectedCategory
          ? `/institutes?category=${selectedCategory}`
          : '/institutes';

        const response = await api.get(endpoint);
        setInstitutes(response.data);
      } catch (error) {
        console.error('Erreur de recuperation:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchInstitutes();
  }, [selectedCategory]);

  const filteredInstitutes = institutes.filter((inst) =>
    (inst.name || '').toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto space-y-10 px-4 py-8">
      {!selectedCategory && (
        <div className="text-center py-16 bg-pink-600 text-white rounded-[40px] shadow-xl mb-10">
          <h1 className="text-5xl font-extrabold italic">Beauty Center</h1>
          <p className="mt-4 text-xl opacity-90">L&apos;excellence de la beaute en un clic.</p>
        </div>
      )}

      <div className="space-y-6">
        <div className="flex items-center justify-center gap-4">
          {selectedCategory && (
            <button
              onClick={() => setSelectedCategory(null)}
              className="p-2 hover:bg-pink-100 text-pink-600 rounded-full transition-all"
            >
              <ArrowLeft size={30} />
            </button>
          )}

          <h2 className="text-3xl font-bold text-center text-gray-800">
            {selectedCategory ? `Instituts de ${selectedCategory}` : 'Que recherchez-vous aujourd\u2019hui ?'}
          </h2>
        </div>

        <div className="animate-in fade-in zoom-in duration-300">
          <SearchFilter
            selectedCategory={selectedCategory}
            onSearchChange={setSearchQuery}
            onCategoryChange={(category) => setSelectedCategory(category || null)}
            showCategories={showCategories || !!selectedCategory}
          />

          <div className="flex justify-center">
            <button
              onClick={() => setShowCategories((prev) => !prev)}
              className="px-4 py-2 rounded-full border border-pink-200 text-pink-600 font-semibold hover:bg-pink-50 transition"
            >
              {showCategories || selectedCategory ? 'Masquer categories' : 'Afficher categories'}
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        {loading ? (
          <div className="col-span-full flex flex-col items-center py-20">
            <Loader2 className="animate-spin text-pink-600" size={40} />
            <p className="text-gray-400 mt-2">Chargement des instituts...</p>
          </div>
        ) : filteredInstitutes.length > 0 ? (
          filteredInstitutes.map((inst) => (
            <InstituteCard
              key={inst.id || inst._id}
              id={inst.id || inst._id}
              name={inst.name}
              category={inst.category || selectedCategory || 'Beaute'}
              address={inst.address || 'Adresse non renseignee'}
              image={inst.image || inst.logo}
            />
          ))
        ) : (
          <div className="col-span-full text-center py-20 text-gray-400 border-2 border-dashed rounded-3xl italic">
            Aucun institut trouve avec ce filtre.
          </div>
        )}
      </div>
    </div>
  );
}
