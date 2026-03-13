import { createBrowserRouter } from 'react-router';
import { Layout } from './components/layout';
import Dashboard from './pages/dashboard';
import NotesPage from './pages/notes';
import CalendarPage from './pages/calendar';
import ConfigPage from './pages/config';

export function createAppRouter(onLogout: () => void) {
  return createBrowserRouter([
    {
      path: '/',
      element: (
        <Layout onLogout={onLogout}>
          <Dashboard />
        </Layout>
      ),
    },
    {
      path: '/notes',
      element: (
        <Layout onLogout={onLogout}>
          <NotesPage />
        </Layout>
      ),
    },
    {
      path: '/calendar',
      element: (
        <Layout onLogout={onLogout}>
          <CalendarPage />
        </Layout>
      ),
    },
    {
      path: '/config',
      element: (
        <Layout onLogout={onLogout}>
          <ConfigPage />
        </Layout>
      ),
    },
  ]);
}
