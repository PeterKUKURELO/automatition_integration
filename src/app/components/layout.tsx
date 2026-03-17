import { ReactNode } from 'react';
import { Navbar } from './navbar';
import type { User } from '../types';

interface LayoutProps {
  children: ReactNode;
  user: User;
  onLogout?: () => void;
}

export function Layout({ children, user, onLogout }: LayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar user={user} onLogout={onLogout} />
      {children}
    </div>
  );
}
