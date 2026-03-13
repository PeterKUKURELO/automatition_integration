// Types and Interfaces for Pay-me Integration Management System

export type Priority = 'high' | 'medium' | 'low';
export type Environment = 'sandbox' | 'production';
export type TaskStatus = 'pending' | 'in_progress' | 'completed' | 'blocked';
export type UserRole = 'integrator' | 'commercial' | 'admin';

export type IntegrationSchema = 
  | 'MODAL'
  | 'SDK'
  | 'READYPAGO'
  | 'VPOS'
  | 'FLEX'
  | 'PRESTASHOP'
  | 'WOOCOMMERCE'
  | 'VTEX';

export interface MerchantIds {
  visa?: string;
  mastercard?: string;
  amex?: string;
  diners?: string;
}

export interface Credentials {
  clientId?: string;
  username?: string;
  password?: string;
  merchantIds?: MerchantIds;
  apiKey?: string;
  secretKey?: string;
}

export interface ChecklistItem {
  id: string;
  label: string;
  completed: boolean;
  completedAt?: Date;
  completedBy?: string;
}

export interface IntegrationTask {
  id: string;
  siCode?: string;
  siUrl?: string;
  startDate: Date;
  merchantName: string;
  commercial: string;
  integrator: string;
  schema: IntegrationSchema;
  environment: Environment;
  endDate?: Date;
  priority: Priority;
  status: TaskStatus;
  merchantData?: {
    businessName: string;
    ruc?: string;
    email?: string;
    phone?: string;
    currency?: string;
    mcc?: string;
  };
  credentials?: Credentials;
  integrationChecklist?: ChecklistItem[];
  productionChecklist?: ChecklistItem[];
  notes?: string;
}

export interface DailyNote {
  id: string;
  date: Date;
  commercial: string;
  merchant: string;
  status: TaskStatus;
  content: string;
  taskId?: string;
  createdBy: string;
}

export interface Meeting {
  id: string;
  merchant: string;
  date: Date;
  purpose: string;
  notes?: string;
  evidence?: string[];
  attendees?: string[];
  createdBy: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface DashboardMetrics {
  totalPending: number;
  highPriority: number;
  mediumPriority: number;
  completed: number;
  averageDuration: number;
  overdue: number;
}

export interface FilterOptions {
  merchants?: string[];
  commercials?: string[];
  integrators?: string[];
  schemas?: IntegrationSchema[];
  environments?: Environment[];
  priorities?: Priority[];
  statuses?: TaskStatus[];
  dateRange?: {
    from?: Date;
    to?: Date;
  };
}

// Master Data
export interface MasterDataItem {
  id: string;
  name: string;
  active: boolean;
}

export interface AppConfig {
  integrators: MasterDataItem[];
  commercials: MasterDataItem[];
  environments: MasterDataItem[];
  schemas: MasterDataItem[];
  currencies: MasterDataItem[];
  taskStatuses: MasterDataItem[];
}
