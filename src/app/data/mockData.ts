import type { IntegrationTask, DailyNote, Meeting, User, DashboardMetrics, AppConfig } from '../types';

// Current User
export const currentUser: User = {
  id: '1',
  name: 'Carlos Mendoza',
  email: 'carlos.mendoza@alignet.com',
  role: 'admin',
};

export const mockUsers: User[] = [
  currentUser,
  {
    id: '2',
    name: 'Ana García',
    email: 'ana.garcia@alignet.com',
    role: 'commercial',
  },
  {
    id: '3',
    name: 'María Quispe',
    email: 'maria.quispe@alignet.com',
    role: 'integrator',
  },
];

// Mock Tasks
export const mockTasks: IntegrationTask[] = [
  {
    id: 'INT-001',
    siCode: 'SI-001',
    siUrl: 'https://alignet.atlassian.net/browse/ALGADQINT-1277',
    startDate: new Date('2026-03-01'),
    merchantName: 'TechStore Perú',
    commercial: 'Ana García',
    integrator: 'Carlos Mendoza',
    schema: 'FLEX',
    environment: 'sandbox',
    priority: 'high',
    status: 'in_progress',
    merchantData: {
      businessName: 'TechStore Perú SAC',
      ruc: '20123456789',
      email: 'tech@techstore.pe',
      phone: '+51 999 888 777',
      currency: 'PEN',
      mcc: '5732',
    },
    credentials: {
      clientId: 'techstore_client_123',
      username: 'techstore_user',
      password: '********',
      merchantIds: {
        visa: '123456',
        mastercard: '789012',
      },
    },
    integrationChecklist: [
      { id: '1', label: 'Definir alcance', completed: true },
      { id: '2', label: 'Confirmar requisitos', completed: true },
      { id: '3', label: 'Completar datos de comercio', completed: true },
      { id: '4', label: 'Crear merchant', completed: true },
      { id: '5', label: 'Configurar credenciales', completed: false },
      { id: '6', label: 'Probar credenciales', completed: false },
      { id: '7', label: 'Pruebas sandbox', completed: false },
      { id: '8', label: 'Paso a producción', completed: false },
    ],
  },
  {
    id: 'INT-002',
    siCode: 'SI-002',
    siUrl: '/si/SI-002',
    startDate: new Date('2026-03-05'),
    merchantName: 'Farmacia Salud',
    commercial: 'Luis Torres',
    integrator: 'María Quispe',
    schema: 'SDK',
    environment: 'production',
    priority: 'medium',
    status: 'pending',
    endDate: new Date('2026-03-15'),
    merchantData: {
      businessName: 'Farmacia Salud EIRL',
      ruc: '20987654321',
      email: 'contacto@farmaciasalud.pe',
      phone: '+51 987 654 321',
      currency: 'PEN',
      mcc: '5912',
    },
  },
  {
    id: 'INT-003',
    siCode: 'SI-003',
    siUrl: '/si/SI-003',
    startDate: new Date('2026-02-20'),
    merchantName: 'Moda Boutique',
    commercial: 'Ana García',
    integrator: 'Pedro Ramírez',
    schema: 'WOOCOMMERCE',
    environment: 'sandbox',
    priority: 'low',
    status: 'completed',
    endDate: new Date('2026-03-08'),
  },
  {
    id: 'INT-004',
    siCode: 'SI-004',
    siUrl: '/si/SI-004',
    startDate: new Date('2026-03-08'),
    merchantName: 'ElectroMax',
    commercial: 'Carmen Silva',
    integrator: 'Carlos Mendoza',
    schema: 'VTEX',
    environment: 'sandbox',
    priority: 'high',
    status: 'blocked',
    merchantData: {
      businessName: 'ElectroMax SAC',
      ruc: '20456789123',
      email: 'dev@electromax.pe',
      phone: '+51 999 111 222',
      currency: 'PEN',
      mcc: '5732',
    },
  },
  {
    id: 'INT-005',
    siCode: 'SI-005',
    siUrl: '/si/SI-005',
    startDate: new Date('2026-03-02'),
    merchantName: 'Restaurant Sabores',
    commercial: 'Luis Torres',
    integrator: 'María Quispe',
    schema: 'VPOS',
    environment: 'production',
    priority: 'medium',
    status: 'in_progress',
  },
];

// Mock Daily Notes
export const mockNotes: DailyNote[] = [
  {
    id: 'NOTE-001',
    date: new Date('2026-03-10'),
    commercial: 'Ana García',
    merchant: 'TechStore Perú',
    status: 'in_progress',
    content: 'Cliente solicita acelerar proceso de integración. Revisar credenciales mañana.',
    taskId: 'INT-001',
    createdBy: 'Ana García',
  },
  {
    id: 'NOTE-002',
    date: new Date('2026-03-09'),
    commercial: 'Luis Torres',
    merchant: 'Farmacia Salud',
    status: 'pending',
    content: 'Pendiente confirmación de datos de merchant IDs.',
    taskId: 'INT-002',
    createdBy: 'Luis Torres',
  },
];

// Mock Meetings
export const mockMeetings: Meeting[] = [
  {
    id: 'MEET-001',
    merchant: 'TechStore Perú',
    date: new Date('2026-03-12T10:00:00'),
    purpose: 'Revisión de avances de integración',
    notes: 'Cliente confirma que ya tiene ambiente de pruebas configurado.',
    attendees: ['Ana García', 'Carlos Mendoza'],
    createdBy: 'Ana García',
  },
  {
    id: 'MEET-002',
    merchant: 'ElectroMax',
    date: new Date('2026-03-15T15:00:00'),
    purpose: 'Kick-off del proyecto',
    attendees: ['Carmen Silva', 'Carlos Mendoza'],
    createdBy: 'Carmen Silva',
  },
];

// Dashboard Metrics
export const mockMetrics: DashboardMetrics = {
  totalPending: 2,
  highPriority: 2,
  mediumPriority: 2,
  completed: 1,
  averageDuration: 12,
  overdue: 1,
};

// App Configuration
export const appConfig: AppConfig = {
  integrators: [
    { id: '1', name: 'Carlos Mendoza', active: true },
    { id: '2', name: 'María Quispe', active: true },
    { id: '3', name: 'Pedro Ramírez', active: true },
  ],
  commercials: [
    { id: '1', name: 'Ana García', active: true },
    { id: '2', name: 'Luis Torres', active: true },
    { id: '3', name: 'Carmen Silva', active: true },
  ],
  environments: [
    { id: '1', name: 'sandbox', active: true },
    { id: '2', name: 'production', active: true },
  ],
  schemas: [
    { id: '1', name: 'SDK', active: true },
    { id: '2', name: 'READYPAGO', active: true },
    { id: '3', name: 'VPOS', active: true },
    { id: '4', name: 'FLEX', active: true },
    { id: '5', name: 'PRESTASHOP', active: true },
    { id: '6', name: 'WOOCOMMERCE', active: true },
    { id: '7', name: 'VTEX', active: true },
  ],
  currencies: [
    { id: '1', name: 'PEN', active: true },
    { id: '2', name: 'USD', active: true },
  ],
  taskStatuses: [
    { id: '1', name: 'pending', active: true },
    { id: '2', name: 'in_progress', active: true },
    { id: '3', name: 'completed', active: true },
    { id: '4', name: 'blocked', active: true },
  ],
};
