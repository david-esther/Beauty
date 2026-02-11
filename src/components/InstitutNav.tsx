// components/InstituteCard.tsx
import Link from 'next/link';

export default function InstituteCard({ id, name, category, address, image }: any) {
  return (
    <div className="bg-white rounded-[2rem] overflow-hidden shadow-sm border border-gray-100 group">
      <div className="relative h-48 bg-gray-100">
        <img 
          src={image || "/placeholder-beauty.jpg"} 
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-5">
        <h3 className="font-bold text-lg text-gray-800">{name}</h3>
        <p className="text-sm text-gray-400 mb-4">{address}</p>
        
        {/* LIEN DYNAMIQUE VERS LES DÉTAILS */}
        <Link href={`/instituts/${id}`}>
          <button className="w-full bg-pink-50 text-pink-600 font-bold py-3 rounded-xl hover:bg-pink-600 hover:text-white transition-all">
            Voir les services
          </button>
        </Link>
      </div>
    </div>
  );
}
