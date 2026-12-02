import { apiClient } from '@/lib/apiClient';
import type { Patient } from '../types';

export const patientKeys = {
  all: ['patients'] as const,
  list: () => [...patientKeys.all, 'list'] as const,
  detail: (id: string) => [...patientKeys.all, 'detail', id] as const,
};

export const patientsApi = {
  list: () => apiClient.get<Patient[]>('/patients'),
  get: (id: string) => apiClient.get<Patient>(`/patients/${id}`),
};
