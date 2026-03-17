import { createBrowserRouter, Navigate } from 'react-router';
import { Layout } from './components/layout';
import Dashboard from './pages/dashboard';
import NotesPage from './pages/notes';
import CalendarPage from './pages/calendar';
import ConfigPage from './pages/config';
import type { User } from './types';
import { canAccessCalendar, canAccessConfig, canAccessNotes } from './lib/role-access';

export function createAppRouter(user: User, onLogout: () => void) {
  const routes = [
    {
      path: '/',
      element: (
        <Layout user={user} onLogout={onLogout}>
          <Dashboard user={user} />
        </Layout>
      ),
    },
  ];

  if (canAccessNotes(user.role)) {
    routes.push({
      path: '/notes',
      element: (
        <Layout user={user} onLogout={onLogout}>
          <NotesPage user={user} />
        </Layout>
      ),
    });
  }

  if (canAccessCalendar(user.role)) {
    routes.push({
      path: '/calendar',
      element: (
        <Layout user={user} onLogout={onLogout}>
          <CalendarPage user={user} />
        </Layout>
      ),
    });
  }

  if (canAccessConfig(user.role)) {
    routes.push({
      path: '/config',
      element: (
        <Layout user={user} onLogout={onLogout}>
          <ConfigPage user={user} />
        </Layout>
      ),
    });
  }

  routes.push({
    path: '*',
    element: <Navigate to="/" replace />,
  });

  return createBrowserRouter(routes);
}
