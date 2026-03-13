import { ReactNode } from 'react';
import { Navbar } from './navbar';
import { currentUser } from '../data/mockData';

interface LayoutProps {
  children: ReactNode;
  onLogout?: () => void;
}

export function Layout({ children, onLogout }: LayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar user={currentUser} onLogout={onLogout} />
      {children}
    </div>
  );
}
