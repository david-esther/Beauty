"use client";
import { useEffect, useMemo, useState } from 'react';
import { Users, Calendar, Loader2 } from 'lucide-react';
import api from '../../../services/api';
import { getCurrentInstitute } from '../../../services/currentInstitute';

interface ServiceItem {
  id: string;
  name: string;
}

interface ApprentiItem {
  id: string;
  name: string;
}

interface ReservationItem {
  id: string;
  dateTime: string;
  status: 'PENDING' | 'ACCEPTED' | 'REFUSED' | 'COMPLETED' | 'CANCELLED';
  client?: { name?: string };
  service?: { name?: string };
}

export default function InstitutDashboard() {
  const [instituteName, setInstituteName] = useState('Mon Institut');
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [apprentis, setApprentis] = useState<ApprentiItem[]>([]);
  const [reservations, setReservations] = useState<ReservationItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const currentInstitute = await getCurrentInstitute();

        if (currentInstitute) {
          setInstituteName(currentInstitute.name || 'Mon Institut');

          const [servicesRes, apprentisRes, reservationsRes] = await Promise.all([
            api.get(`/services?institutId=${currentInstitute.id}`),
            api.get(`/apprentis?institutId=${currentInstitute.id}`),
            api.get('/reservations/institut'),
          ]);

          setServices(servicesRes.data || []);
          setApprentis(apprentisRes.data || []);
          setReservations(reservationsRes.data || []);
        }
      } catch (error) {
        console.error('Erreur chargement dashboard institut:', error);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const todayCount = useMemo(() => {
    const today = new Date();
    const y = today.getFullYear();
    const m = today.getMonth();
    const d = today.getDate();

    return reservations.filter((r) => {
      const rdv = new Date(r.dateTime);
      return rdv.getFullYear() === y && rdv.getMonth() === m && rdv.getDate() === d;
    }).length;
  }, [reservations]);

  const upcoming = useMemo(
    () => reservations
      .filter((r) => r.status === 'PENDING' || r.status === 'ACCEPTED')
      .sort((a, b) => new Date(a.dateTime).getTime() - new Date(b.dateTime).getTime())
      .slice(0, 5),
    [reservations]
  );

  const stats = [
    { label: 'Apprentis actifs', value: String(apprentis.length), icon: <Users className="text-blue-600" />, bg: 'bg-blue-50' },
    { label: "RDV aujourd&apos;hui", value: String(todayCount), icon: <Calendar className="text-green-600" />, bg: 'bg-green-50' },
    { label: 'Services actifs', value: String(services.length), icon: <Calendar className="text-purple-600" />, bg: 'bg-purple-50' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Tableau de bord</h1>
        <p className="text-gray-500">Bienvenue dans l&apos;espace de gestion de {instituteName}.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <div className={`w-12 h-12 ${stat.bg} rounded-xl flex items-center justify-center mb-4`}>
              {stat.icon}
            </div>
            <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
            <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h2 className="text-lg font-bold text-gray-800 mb-4">Prochains Rendez-vous</h2>

        {loading ? (
          <div className="p-8 text-center text-gray-500 flex flex-col items-center gap-2">
            <Loader2 className="animate-spin text-blue-600" size={22} />
            Chargement...
          </div>
        ) : upcoming.length === 0 ? (
          <div className="text-gray-500">Aucun rendez-vous en attente.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-gray-400 text-sm uppercase">
                  <th className="pb-4 font-medium">Client</th>
                  <th className="pb-4 font-medium">Service</th>
                  <th className="pb-4 font-medium">Heure</th>
                  <th className="pb-4 font-medium">Statut</th>
                </tr>
              </thead>
              <tbody className="text-gray-600">
                {upcoming.map((apt) => (
                  <tr key={apt.id} className="border-t border-gray-50">
                    <td className="py-4 font-medium">{apt.client?.name || 'Client'}</td>
                    <td className="py-4">{apt.service?.name || 'Service'}</td>
                    <td className="py-4">{new Date(apt.dateTime).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}</td>
                    <td className="py-4">
                      <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-bold">{apt.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

