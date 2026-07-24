export type UserRole = 'Super Admin' | 'Support Agent' | 'Employee';
export type TicketStatus = 'Open' | 'In Progress' | 'Resolved' | 'Closed';
export type TicketPriority = 'Low' | 'Medium' | 'High' | 'Critical';

export interface User {
  id: string; name: string; email: string; role: UserRole; department: string;
  employeeCode: string; status: 'Active' | 'Inactive'; phone?: string; address?: string;
}

export interface Comment { id: string; author: string; body: string; createdAt: string; }
export interface TicketHistory { id: string; label: string; actor: string; createdAt: string; }
export interface Ticket {
  id: string; number: string; subject: string; description: string; category: string;
  priority: TicketPriority; status: TicketStatus; assignedTo: string; createdBy: string;
  createdAt: string; comments: Comment[]; history: TicketHistory[];
}

export interface Category { id: string; name: string; description: string; ticketCount: number; status: 'Active' | 'Inactive'; }
export interface Role { id: string; name: UserRole; description: string; permissions: string[]; }
