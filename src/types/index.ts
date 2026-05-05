export type ClientStatus = 'approved' | 'pending' | 'rejected';
export type KanbanStatus = 'new' | 'in_review' | 'approved' | 'rejected';
export type Page = 'dashboard' | 'clients' | 'applications' | 'calculator';
export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface TimelineEvent {
  id: string;
  type: 'created' | 'status_changed' | 'edited' | 'note_added';
  description: string;
  timestamp: string;
  user: string;
}

export interface Client {
  id: string;
  // Personal
  name: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  address: string;
  occupation: string;
  annualIncome: number;
  creditScore: number;
  // Loan
  loanAmount: number;
  propertyPrice: number;
  downPayment: number;
  interestRate: number;
  termYears: number;
  // Status
  status: ClientStatus;
  kanbanStatus: KanbanStatus;
  notes: string;
  // Meta
  createdAt: string;
  updatedAt: string;
  timeline: TimelineEvent[];
}

export interface Toast {
  id: string;
  type: ToastType;
  message: string;
}

export interface LoanCalculation {
  monthlyPayment: number;
  totalPayment: number;
  totalInterest: number;
  ltvRatio: number;
  monthlyBreakdown: { principal: number; interest: number };
}

export interface KanbanColumn {
  id: KanbanStatus;
  label: string;
  color: string;
  bgColor: string;
}
