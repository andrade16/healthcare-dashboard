import { AppShell, Burger, Group, NavLink, Text } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconHeartbeat, IconLayoutDashboard, IconUsers } from '@tabler/icons-react';
import { NavLink as RouterNavLink, Outlet } from 'react-router';

import { ColorSchemeToggle } from '@/components/ColorSchemeToggle';

import classes from './AppLayout.module.css';

const navItems = [
  { to: '/', label: 'Dashboard', icon: IconLayoutDashboard, end: true },
  { to: '/patients', label: 'Patients', icon: IconUsers, end: false },
];

export function AppLayout() {
  const [opened, { toggle, close }] = useDisclosure();

  return (
    <AppShell
      header={{ height: 60 }}
      navbar={{ width: 240, breakpoint: 'sm', collapsed: { mobile: !opened } }}
      padding="lg"
    >
      <AppShell.Header>
        <Group h="100%" px="md">
          <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
          <div className={classes.brand}>
            <IconHeartbeat size={24} />
            <Text fw={700} size="lg">
              Healthcare Dashboard
            </Text>
          </div>
        </Group>
      </AppShell.Header>

      <AppShell.Navbar p="sm">
        {/* `grow` fills the remaining height, pinning the next section to the bottom */}
        <AppShell.Section grow>
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              component={RouterNavLink}
              to={to}
              end={end}
              label={label}
              leftSection={<Icon size={18} stroke={1.6} />}
              onClick={close}
            />
          ))}
        </AppShell.Section>

        <AppShell.Section className={classes.navFooter}>
          <ColorSchemeToggle />
        </AppShell.Section>
      </AppShell.Navbar>

      <AppShell.Main className={classes.main}>
        <Outlet />
      </AppShell.Main>
    </AppShell>
  );
}
