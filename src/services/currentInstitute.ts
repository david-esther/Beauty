import api from './api';

export interface CurrentInstitute {
  id: string;
  name: string;
  user?: {
    id: string;
    name?: string;
    email?: string;
  };
}

export async function getCurrentInstitute(): Promise<CurrentInstitute | null> {
  const meResponse = await api.get('/auth/me');
  const currentUserId: string | undefined = meResponse.data?.user?.id;
  if (!currentUserId) return null;

  const institutesResponse = await api.get('/institutes');
  const institutes: CurrentInstitute[] = institutesResponse.data || [];

  return institutes.find((inst) => inst.user?.id === currentUserId) || null;
}
