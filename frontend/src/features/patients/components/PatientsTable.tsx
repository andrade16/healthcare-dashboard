import { Alert, Anchor, Center, Loader, Table, Text } from '@mantine/core';
import { IconAlertCircle } from '@tabler/icons-react';
import { Link } from 'react-router';

import { usePatients } from '../api/hooks';

export function PatientsTable() {
  const { data: patients, isPending, isError, error } = usePatients();

  if (isPending) {
    return (
      <Center py="xl">
        <Loader />
      </Center>
    );
  }

  if (isError) {
    return (
      <Alert color="red" icon={<IconAlertCircle size={18} />} title="Could not load patients">
        {error.message}
      </Alert>
    );
  }

  if (patients.length === 0) {
    return (
      <Text c="dimmed" ta="center" py="xl">
        No patients yet.
      </Text>
    );
  }

  return (
    <Table striped highlightOnHover verticalSpacing="sm">
      <Table.Thead>
        <Table.Tr>
          <Table.Th>Name</Table.Th>
          <Table.Th>Date of birth</Table.Th>
          <Table.Th>Email</Table.Th>
          <Table.Th>Phone</Table.Th>
        </Table.Tr>
      </Table.Thead>
      <Table.Tbody>
        {patients.map((patient) => (
          <Table.Tr key={patient.id}>
            <Table.Td>
              <Anchor component={Link} to={`/patients/${patient.id}`}>
                {patient.last_name}, {patient.first_name}
              </Anchor>
            </Table.Td>
            <Table.Td>{patient.date_of_birth}</Table.Td>
            <Table.Td>{patient.email ?? '—'}</Table.Td>
            <Table.Td>{patient.phone ?? '—'}</Table.Td>
          </Table.Tr>
        ))}
      </Table.Tbody>
    </Table>
  );
}
