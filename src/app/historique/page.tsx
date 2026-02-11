"use client";
import { useEffect, useMemo, useState } from 'react';
import { CheckCircle, Loader2, RotateCcw } from 'lucide-react';
import Link from 'next/link';
import api from '../../services/api';

interface Reservation {
  id: string;
  dateTime: string;
  status: 'PENDING' | 'ACCEPTED' | 'REFUSED' | 'COMPLETED' | 'CANCELLED';
  service: {
    name: string;
    price: number;
    institute?: {
      id?: string;
      name?: string;
    };
  };
}

const statusTone = {
  COMPLETED: 'text-green-600 bg-green-100',
  CANCELLED: 'text-gray-500 bg-gray-200',
  REFUSED: 'text-red-600 bg-red-100',
};

export default function HistoryPage() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyReservations = async () => {
      setLoading(true);
      try {
        const response = await api.get('/reservations/me');
        setReservations(response.data || []);
      } catch (error) {
        console.error('Erreur de chargement historique:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMyReservations();
  }, []);

  const history = useMemo(
    () => reservations.filter((r) => r.status === 'COMPLETED' || r.status === 'CANCELLED' || r.status === 'REFUSED'),
    [reservations]
  );

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">Historique des soins</h1>

      {loading ? (
        <div className="text-center py-20 text-gray-500 flex flex-col items-center gap-3">
          <Loader2 className="animate-spin text-pink-600" size={28} />
          Chargement de votre historique...
        </div>
      ) : history.length > 0 ? (
        <div className="space-y-4">
          {history.map((item) => {
            const date = new Date(item.dateTime);
            const statusClass = statusTone[item.status as keyof typeof statusTone] || 'text-gray-500 bg-gray-100';
            return (
              <div key={item.id} className="bg-gray-50 rounded-2xl p-5 flex justify-between items-center border border-gray-100">
                <div className="flex gap-4 items-center">
                  <div className={`p-2 rounded-full ${statusClass}`}>
                    <CheckCircle size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{item.service?.institute?.name || 'Institut'}</h3>
                    <p className="text-sm text-gray-500">
                      {item.service?.name} - {date.toLocaleDateString('fr-FR')}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-2 items-end">
                  <span className="font-bold text-gray-700">{item.service?.price ?? 0} FCFA</span>
                  {item.service?.institute?.id ? (
                    <Link
                      href={`/instituts/${item.service.institute.id}`}
                      className="text-xs flex items-center gap-1 text-pink-600 font-bold hover:bg-pink-50 p-1 rounded"
                    >
                      <RotateCcw size={14} /> Reprendre
                    </Link>
                  ) : (
                    <span className="text-xs text-gray-400">Reprise indisponible</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed">
          <p className="text-gray-500">Aucun historique pour le moment.</p>
        </div>
      )}
    </div>
  );
}
