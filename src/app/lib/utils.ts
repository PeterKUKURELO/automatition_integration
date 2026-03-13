import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Priority, Environment, TaskStatus } from "../types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getPriorityColor(priority: Priority): string {
  switch (priority) {
    case 'high':
      return 'border border-white/20 bg-[#FF4D4F]/90 text-white';
    case 'medium':
      return 'border border-white/20 bg-[#FFC53D]/90 text-slate-900';
    case 'low':
      return 'border border-white/20 bg-[#52C41A]/90 text-white';
    default:
      return 'border border-white/20 bg-slate-500/90 text-white';
  }
}

export function getEnvironmentColor(environment: Environment): string {
  switch (environment) {
    case 'sandbox':
      return 'border border-white/20 bg-[#4F7BFF]/90 text-white';
    case 'production':
      return 'border border-white/20 bg-[#6ACB9A]/90 text-white';
    default:
      return 'border border-white/20 bg-slate-500/90 text-white';
  }
}

export function getStatusColor(status: TaskStatus): string {
  switch (status) {
    case 'pending':
      return 'border border-white/20 bg-slate-500/90 text-white';
    case 'in_progress':
      return 'border border-white/20 bg-[#2E9BFF]/90 text-white';
    case 'completed':
      return 'border border-white/20 bg-[#52C41A]/90 text-white';
    case 'blocked':
      return 'border border-white/20 bg-[#FF4D4F]/90 text-white';
    default:
      return 'border border-white/20 bg-slate-500/90 text-white';
  }
}

export function getPriorityLabel(priority: Priority): string {
  switch (priority) {
    case 'high':
      return 'Alta';
    case 'medium':
      return 'Media';
    case 'low':
      return 'Baja';
    default:
      return priority;
  }
}

export function getEnvironmentLabel(environment: Environment): string {
  switch (environment) {
    case 'sandbox':
      return 'Integración';
    case 'production':
      return 'Producción';
    default:
      return environment;
  }
}

export function getStatusLabel(status: TaskStatus): string {
  switch (status) {
    case 'pending':
      return 'Pendiente';
    case 'in_progress':
      return 'En Proceso';
    case 'completed':
      return 'Completado';
    case 'blocked':
      return 'Bloqueado';
    default:
      return status;
  }
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('es-PE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date);
}

export function formatDateTime(date: Date): string {
  return new Intl.DateTimeFormat('es-PE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export function calculateDuration(startDate: Date, endDate?: Date): number {
  const end = endDate || new Date();
  const diff = end.getTime() - startDate.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}
