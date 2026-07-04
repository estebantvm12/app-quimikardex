import { createBrowserRouter, Navigate } from 'react-router-dom';
import { AppLayout } from './layout/AppLayout';
import { DashboardPage } from '../features/dashboard/components/DashboardPage';
import { ReactivosPage } from '../features/reactivos/components/ReactivosPage';
import { LoginView } from '../features/auth/components/LoginView';

// @ts-ignore
import { KardexPage } from '../features/kardex/components/KardexPage';

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginView />,
  },
  {
    path: '/',
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="/dashboard" replace />,
      },
      {
        path: 'dashboard',
        element: <DashboardPage />,
      },
      {
        path: 'reactivos',
        element: <ReactivosPage />,
      },
      {
        path: 'kardex',
        element: <KardexPage />,
      },
    ],
  },
  {
    path: '*',
    element: <Navigate to="/dashboard" replace />,
  },
]);