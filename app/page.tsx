"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import SearchFilter from '../components/SearchFilter';
import InstituteCard from '../components/InstituteCard';
import { ArrowLeft, Loader2 } from 'lucide-react';

export default function Home() {
  const router = useRouter();
  
  // États pour les données de l'API
  const [institutes, setInstitutes] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Vérification du token au chargement
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/register');
    }
  }, [router]);

  // CHARGEMENT DYNAMIQUE DEPUIS LE BACKEND
  useEffect(() => {
    const fetchInstitutes = async () => {
      setLoading(true);
      try {
        // Si une catégorie est sélectionnée, on ajoute le paramètre ?category=...
        const url = selectedCategory 
          ? `http://localhost:5000/api/institutes?category=${selectedCategory}`
          : `http://localhost:5000/api/institutes`;

        const response = await fetch(url);
        const data = await response.json();
        setInstitutes(data);
      } catch (error) {
        console.error("Erreur de récupération:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchInstitutes();
  }, [selectedCategory]); // Se relance chaque fois que selectedCategory change

  return (
    <div className="max-w-7xl mx-auto space-y-10 px-4 py-8">
      
      {/* 1. Bannière */}
      {!selectedCategory && (
        <div className="text-center py-16 bg-pink-600 text-white rounded-[40px] shadow-xl mb-10">
          <h1 className="text-5xl font-extrabold italic">Beauty Center</h1>
          <p className="mt-4 text-xl opacity-90">L'excellence de la beauté en un clic.</p>
        </div>
      )}

      {/* 2. Navigation */}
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
            {selectedCategory ? `Instituts de ${selectedCategory}` : "Que recherchez-vous aujourd'hui ?"}
          </h2>
        </div>

        {!selectedCategory && (
          <div className="animate-in fade-in zoom-in duration-300">
            <SearchFilter onFilterChange={(cat) => setSelectedCategory(cat)} />
          </div>
        )}
      </div>

      {/* 3. Résultats (Grille) */}
      {selectedCategory && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          {loading ? (
            <div className="col-span-full flex flex-col items-center py-20">
              <Loader2 className="animate-spin text-pink-600" size={40} />
              <p className="text-gray-400 mt-2">Chargement des instituts...</p>
            </div>
          ) : institutes.length > 0 ? (
            institutes.map((inst: any) => (
              <InstituteCard 
                key={inst._id} // MongoDB utilise _id
                id={inst._id}
                name={inst.name}
                category={inst.category}
                address={inst.address}
                image={inst.image}
              />
            ))
          ) : (
            <div className="col-span-full text-center py-20 text-gray-400 border-2 border-dashed rounded-3xl italic">
              Aucun institut trouvé dans cette catégorie pour le moment.
            </div>
          )}
        </div>
      )}
    </div>
  );
}