"use client";
import { useEffect, useMemo, useState } from 'react';
import { Calendar, CheckCircle2, Clock, Loader2 } from 'lucide-react';
import api from '../../services/api';

interface ReservationItem {
  id: string;
  dateTime: string;
  status: 'PENDING' | 'ACCEPTED' | 'REFUSED' | 'COMPLETED' | 'CANCELLED';
  client?: { name?: string };
  service?: { name?: string };
  apprenti?: { name?: string };
}

const statusStyles = {
  PENDING: 'bg-yellow-50 text-yellow-700',
  ACCEPTED: 'bg-blue-50 text-blue-700',
  REFUSED: 'bg-red-50 text-red-700',
  COMPLETED: 'bg-green-50 text-green-700',
  CANCELLED: 'bg-gray-100 text-gray-600',
};

export default function PlanningPage() {
  const [reservations, setReservations] = useState<ReservationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState('');

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const response = await api.get('/reservations/institut');
        setReservations(response.data || []);
      } catch (error) {
        console.error('Erreur chargement planning:', error);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const groupedByDay = useMemo(() => {
    const groups: Record<string, ReservationItem[]> = {};
    for (const item of reservations) {
      const dayKey = new Date(item.dateTime).toLocaleDateString('fr-FR');
      if (!groups[dayKey]) groups[dayKey] = [];
      groups[dayKey].push(item);
    }
    Object.keys(groups).forEach((key) => {
      groups[key].sort((a, b) => new Date(a.dateTime).getTime() - new Date(b.dateTime).getTime());
    });
    return groups;
  }, [reservations]);

  const orderedDays = useMemo(
    () => Object.keys(groupedByDay).sort((a, b) => {
      const [da, ma, ya] = a.split('/').map(Number);
      const [db, mb, yb] = b.split('/').map(Number);
      return new Date(ya, ma - 1, da).getTime() - new Date(yb, mb - 1, db).getTime();
    }),
    [groupedByDay]
  );

  const updateStatus = async (id: string, status: 'ACCEPTED' | 'REFUSED' | 'COMPLETED') => {
    setUpdatingId(id);
    try {
      const response = await api.put(`/reservations/${id}/status`, { status });
      setReservations((prev) => prev.map((r) => (r.id === id ? response.data : r)));
    } catch (error) {
      console.error('Erreur mise a jour statut:', error);
    } finally {
      setUpdatingId('');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Planning des RDV</h1>
        <p className="text-gray-500 text-sm">Gerez l&apos;emploi du temps et les statuts des rendez-vous.</p>
      </div>

      {loading ? (
        <div className="p-12 text-center text-gray-500 flex flex-col items-center gap-3 bg-white border rounded-2xl">
          <Loader2 className="animate-spin text-blue-600" size={24} />
          Chargement du planning...
        </div>
      ) : orderedDays.length === 0 ? (
        <div className="p-12 text-center text-gray-500 bg-white border rounded-2xl">Aucun rendez-vous pour le moment.</div>
      ) : (
        orderedDays.map((day) => (
          <section key={day} className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">
            <h2 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
              <Calendar size={18} className="text-blue-600" /> {day}
            </h2>

            <div className="space-y-4">
              {groupedByDay[day].map((apt) => {
                const time = new Date(apt.dateTime).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
                return (
                  <div key={apt.id} className="flex flex-col md:flex-row md:items-center gap-4 border border-gray-100 rounded-2xl p-4">
                    <div className="w-20 text-sm font-bold text-gray-500 flex items-center gap-1">
                      <Clock size={14} /> {time}
                    </div>

                    <div className="flex-1">
                      <p className="font-bold text-gray-800">{apt.client?.name || 'Client'}</p>
                      <p className="text-sm text-blue-600">{apt.service?.name || 'Service'} - Apprenti: {apt.apprenti?.name || '-'}</p>
                    </div>

                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${statusStyles[apt.status]}`}>
                      {apt.status}
                    </span>

                    <div className="flex items-center gap-2">
                      <button onClick={() => updateStatus(apt.id, 'ACCEPTED')} disabled={updatingId === apt.id} className="px-3 py-1.5 text-xs font-bold rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100">Accepter</button>
                      <button onClick={() => updateStatus(apt.id, 'COMPLETED')} disabled={updatingId === apt.id} className="px-3 py-1.5 text-xs font-bold rounded-lg bg-green-50 text-green-700 hover:bg-green-100 flex items-center gap-1"><CheckCircle2 size={12} /> Termine</button>
                      <button onClick={() => updateStatus(apt.id, 'REFUSED')} disabled={updatingId === apt.id} className="px-3 py-1.5 text-xs font-bold rounded-lg bg-red-50 text-red-700 hover:bg-red-100">Refuser</button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))
      )}
    </div>
  );
}

