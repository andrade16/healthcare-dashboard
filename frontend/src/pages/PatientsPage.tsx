import { Paper, Stack, Title } from '@mantine/core';

import { PatientsTable } from '@/features/patients/components/PatientsTable';

export function PatientsPage() {
  return (
    <Stack gap="lg">
      <Title order={2}>Patients</Title>
      <Paper withBorder p="md">
        <PatientsTable />
      </Paper>
    </Stack>
  );
}
