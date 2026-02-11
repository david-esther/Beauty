"use client";
import { useEffect, useMemo, useState } from 'react';
import { Calendar, Clock, Loader2, XCircle } from 'lucide-react';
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
      name?: string;
    };
  };
}

const statusLabel = {
  PENDING: 'En attente',
  ACCEPTED: 'Confirme',
  REFUSED: 'Refuse',
  COMPLETED: 'Termine',
  CANCELLED: 'Annule',
};

export default function AppointmentPage() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState('');

  useEffect(() => {
    const fetchMyReservations = async () => {
      setLoading(true);
      try {
        const response = await api.get('/reservations/me');
        setReservations(response.data || []);
      } catch (error) {
        console.error('Erreur de chargement des reservations:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMyReservations();
  }, []);

  const upcoming = useMemo(
    () => reservations.filter((r) => r.status === 'PENDING' || r.status === 'ACCEPTED'),
    [reservations]
  );

  const handleCancelReservation = async (id: string) => {
    setCancellingId(id);
    try {
      await api.delete(`/reservations/${id}`);
      setReservations((prev) =>
        prev.map((r) => (r.id === id ? { ...r, status: 'CANCELLED' } : r))
      );
    } catch (error) {
      console.error("Impossible d'annuler ce rendez-vous:", error);
    } finally {
      setCancellingId('');
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8">Mes Rendez-vous</h1>

      {loading ? (
        <div className="text-center py-20 text-gray-500 flex flex-col items-center gap-3">
          <Loader2 className="animate-spin text-pink-600" size={28} />
          Chargement de vos rendez-vous...
        </div>
      ) : upcoming.length > 0 ? (
        upcoming.map((rdv) => {
          const date = new Date(rdv.dateTime);
          return (
            <div key={rdv.id} className="bg-white rounded-2xl p-6 shadow-lg border-t-4 border-pink-500 mb-4">
              <div className="flex justify-between items-start gap-4">
                <div>
                  <h2 className="text-xl font-bold text-gray-800">{rdv.service?.institute?.name || 'Institut'}</h2>
                  <p className="text-pink-600 font-medium">{rdv.service?.name}</p>
                </div>
                <span className="bg-pink-50 text-pink-700 px-3 py-1 rounded-full text-sm font-bold">
                  {statusLabel[rdv.status]}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3 text-gray-600">
                <div className="flex items-center gap-2"><Calendar size={18} /> {date.toLocaleDateString('fr-FR')}</div>
                <div className="flex items-center gap-2"><Clock size={18} /> {date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}</div>
              </div>

              <div className="mt-3 text-sm font-semibold text-gray-500">Tarif: {rdv.service?.price ?? 0} FCFA</div>

              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => handleCancelReservation(rdv.id)}
                  disabled={cancellingId === rdv.id}
                  className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-red-50 hover:text-red-600 transition disabled:opacity-60"
                >
                  {cancellingId === rdv.id ? <Loader2 className="animate-spin" size={16} /> : <XCircle size={18} />}
                  Annuler
                </button>
              </div>
            </div>
          );
        })
      ) : (
        <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed">
          <p className="text-gray-500">Vous n&apos;avez aucun rendez-vous prevu.</p>
          <Link href="/" className="text-pink-600 font-bold mt-2 block">Prendre un rendez-vous</Link>
        </div>
      )}
    </div>
  );
}
