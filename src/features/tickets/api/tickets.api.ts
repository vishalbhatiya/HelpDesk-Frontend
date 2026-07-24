import { apiClient } from '@/lib/api/client';
import type { Comment, Ticket, TicketPriority } from '@/types';

export interface CreateTicketInput { subject: string; category: string; priority: TicketPriority; description: string; }
export const ticketsApi = {
  list: async () => (await apiClient.get<Ticket[]>('/tickets')).data,
  detail: async (id: string) => (await apiClient.get<Ticket>(`/tickets/${id}`)).data,
  create: async (input: CreateTicketInput) => (await apiClient.post<Ticket>('/tickets', input)).data,
  comment: async (id: string, body: string) => (await apiClient.post<Comment>(`/tickets/${id}/comments`, { body })).data,
};
