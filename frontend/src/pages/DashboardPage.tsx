import { Paper, SimpleGrid, Stack, Text, Title } from '@mantine/core';

const stats = [
  { label: 'Total patients', value: '—' },
  { label: 'Appointments today', value: '—' },
  { label: 'Pending follow-ups', value: '—' },
];

export function DashboardPage() {
  return (
    <Stack gap="lg">
      <Title order={2}>Dashboard</Title>
      <SimpleGrid cols={{ base: 1, sm: 3 }}>
        {stats.map((stat) => (
          <Paper key={stat.label} withBorder p="md">
            <Text size="sm" c="dimmed">
              {stat.label}
            </Text>
            <Text size="xl" fw={700}>
              {stat.value}
            </Text>
          </Paper>
        ))}
      </SimpleGrid>
    </Stack>
  );
}
