import { useCallback, useMemo, useState } from 'react';
import { RouterProvider } from 'react-router';
import { Toaster } from './components/ui/sonner';
import { createAppRouter } from './routes';
import { LoginScreen } from './components/login-screen';
import { mockUsers } from './data/mockData';
import type { User } from './types';

const AUTH_STORAGE_KEY = 'payme-session';

function getStoredUser(): User | null {
  if (typeof window === 'undefined') {
    return null;
  }

  const rawSession = window.localStorage.getItem(AUTH_STORAGE_KEY);

  if (!rawSession) {
    return null;
  }

  try {
    const session = JSON.parse(rawSession) as { userId?: string };
    return mockUsers.find((user) => user.id === session.userId) ?? null;
  } catch {
    return null;
  }
}

export default function App() {
  const [authenticatedUser, setAuthenticatedUser] = useState<User | null>(() => getStoredUser());

  const handleLogin = useCallback((user: User) => {
    window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify({ userId: user.id }));
    setAuthenticatedUser(user);
  }, []);

  const handleLogout = useCallback(() => {
    window.localStorage.removeItem(AUTH_STORAGE_KEY);
    setAuthenticatedUser(null);
  }, []);

  const router = useMemo(
    () => (authenticatedUser ? createAppRouter(authenticatedUser, handleLogout) : null),
    [authenticatedUser, handleLogout],
  );

  return (
    <>
      {authenticatedUser && router ? (
        <RouterProvider router={router} />
      ) : (
        <LoginScreen onLogin={handleLogin} />
      )}
      <Toaster />
    </>
  );
}
