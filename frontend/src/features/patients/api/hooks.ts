import { useQuery } from '@tanstack/react-query';

import { patientKeys, patientsApi } from './patients';

export function usePatients() {
  return useQuery({ queryKey: patientKeys.list(), queryFn: patientsApi.list });
}

export function usePatient(id: string) {
  return useQuery({
    queryKey: patientKeys.detail(id),
    queryFn: () => patientsApi.get(id),
    enabled: Boolean(id),
  });
}
