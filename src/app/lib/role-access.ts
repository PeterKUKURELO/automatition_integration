import type { UserRole } from '../types';

export function getRoleLabel(role: UserRole): string {
  switch (role) {
    case 'admin':
      return 'Administrador';
    case 'integrator':
      return 'Integrador';
    case 'commercial':
      return 'Comercial';
    default:
      return role;
  }
}

export function canViewMetrics(role: UserRole): boolean {
  return role === 'admin';
}

export function canCreateIntegrations(role: UserRole): boolean {
  return role === 'commercial';
}

export function canManageChecklist(role: UserRole): boolean {
  return role === 'integrator';
}

export function canAccessNotes(role: UserRole): boolean {
  return role === 'admin' || role === 'integrator' || role === 'commercial';
}

export function canAccessCalendar(role: UserRole): boolean {
  return role === 'admin' || role === 'integrator' || role === 'commercial';
}

export function canAccessConfig(role: UserRole): boolean {
  return role === 'admin';
}
