import { Bell, LogOut, Settings, User } from 'lucide-react';
import { Button } from './ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Avatar, AvatarFallback } from './ui/avatar';
import type { User as UserType } from '../types';
import { Link } from 'react-router';
import payMeLogo from '../../assets/imgs/Pay-Me_Logo.png';
import { canAccessCalendar, canAccessConfig, canAccessNotes, getRoleLabel } from '../lib/role-access';

interface NavbarProps {
  user: UserType;
  onNavigate?: (path: string) => void;
  onLogout?: () => void;
}

export function Navbar({ user, onLogout }: NavbarProps) {
  const navItemClass = 'text-slate-200 hover:bg-white/10 hover:text-white';
  const navItems = [
    { path: '/', label: 'Inicio' },
    ...(canAccessCalendar(user.role) ? [{ path: '/calendar', label: 'Calendario' }] : []),
    ...(canAccessNotes(user.role) ? [{ path: '/notes', label: 'Notas Diarias' }] : []),
    ...(canAccessConfig(user.role) ? [{ path: '/config', label: 'Configuracion' }] : []),
  ];

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-[radial-gradient(circle_at_12%_-120%,rgba(201,60,245,0.35),transparent_48%),radial-gradient(circle_at_92%_220%,rgba(46,155,255,0.28),transparent_45%),linear-gradient(120deg,#140a2c_0%,#020b30_58%,#062349_100%)] shadow-[0_10px_30px_rgba(2,6,23,0.35)] backdrop-blur-xl">
      <div className="flex h-16 items-center px-6">
        <div className="flex items-center gap-3">
          <img src={payMeLogo} alt="Pay-me" className="h-[3.54rem] w-auto object-contain" />
        </div>

        <div className="ml-12 flex gap-1">
          {navItems.map((item) => (
            <Link key={item.path} to={item.path}>
              <Button variant="ghost" className={navItemClass}>
                {item.label}
              </Button>
            </Link>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-3">
          <Button variant="ghost" size="icon" className="relative text-slate-200 hover:bg-white/10 hover:text-white">
            <Bell className="h-5 w-5" />
            <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-[#FF4D4F]" />
          </Button>

          {canAccessConfig(user.role) ? (
            <Link to="/config">
              <Button variant="ghost" size="icon" className="text-slate-200 hover:bg-white/10 hover:text-white">
                <Settings className="h-5 w-5" />
              </Button>
            </Link>
          ) : null}

          <Button
            variant="outline"
            onClick={onLogout}
            className="border-white/20 bg-white/6 text-slate-100 hover:bg-white/12 hover:text-white"
          >
            <LogOut className="mr-2 h-4 w-4" />
            Cerrar sesión
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="gap-2 text-slate-200 hover:bg-white/10">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-gradient-to-br from-[#C93CF5] to-[#4F7BFF] text-white">
                    {getInitials(user.name)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-col items-start">
                  <span className="text-sm font-medium text-white">{user.name}</span>
                  <span className="text-xs text-slate-300">{getRoleLabel(user.role)}</span>
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>Mi Cuenta</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <User className="mr-2 h-4 w-4" />
                {getRoleLabel(user.role)}
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4" />
                Configuracion
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-red-600" onClick={onLogout}>
                Cerrar sesion
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </nav>
  );
}
