import { useCallback, useMemo, useState } from 'react';
import { RouterProvider } from 'react-router';
import { Toaster } from './components/ui/sonner';
import { createAppRouter } from './routes';
import { LoginScreen } from './components/login-screen';

const AUTH_STORAGE_KEY = 'payme-authenticated';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    if (typeof window === 'undefined') {
      return false;
    }

    return window.localStorage.getItem(AUTH_STORAGE_KEY) === 'true';
  });

  const handleLogin = useCallback(() => {
    window.localStorage.setItem(AUTH_STORAGE_KEY, 'true');
    setIsAuthenticated(true);
  }, []);

  const handleLogout = useCallback(() => {
    window.localStorage.removeItem(AUTH_STORAGE_KEY);
    setIsAuthenticated(false);
  }, []);

  const router = useMemo(() => createAppRouter(handleLogout), [handleLogout]);

  return (
    <>
      {isAuthenticated ? (
        <RouterProvider router={router} />
      ) : (
        <LoginScreen onLogin={handleLogin} />
      )}
      <Toaster />
    </>
  );
}
