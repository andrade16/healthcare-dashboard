import { Alert, Anchor, Loader, Paper, Stack, Text, Title } from '@mantine/core';
import { Link, useParams } from 'react-router';

import { usePatient } from '@/features/patients/api/hooks';

export function PatientDetailPage() {
  const { patientId = '' } = useParams();
  const { data: patient, isPending, isError, error } = usePatient(patientId);

  return (
    <Stack gap="lg">
      <Anchor component={Link} to="/patients" size="sm">
        ← Back to patients
      </Anchor>
      {isPending && <Loader />}
      {isError && <Alert color="red">{error.message}</Alert>}
      {patient && (
        <>
          <Title order={2}>
            {patient.first_name} {patient.last_name}
          </Title>
          <Paper withBorder p="md">
            <Text>Date of birth: {patient.date_of_birth}</Text>
            <Text>Email: {patient.email ?? '—'}</Text>
            <Text>Phone: {patient.phone ?? '—'}</Text>
          </Paper>
        </>
      )}
    </Stack>
  );
}
