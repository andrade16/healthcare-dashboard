import { createBrowserRouter, RouterProvider } from 'react-router';

import { AppLayout } from '@/layouts/AppLayout';
import { DashboardPage } from '@/pages/DashboardPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { PatientDetailPage } from '@/pages/PatientDetailPage';
import { PatientsPage } from '@/pages/PatientsPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />, // header + sidebar
    children: [
      { index: true, element: <DashboardPage /> }, // "/"
      { path: 'patients', element: <PatientsPage /> }, // "/patients"
      { path: 'patients/:patientId', element: <PatientDetailPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
