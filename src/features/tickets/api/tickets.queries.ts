import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ticketsApi, type CreateTicketInput } from './tickets.api';

export const ticketKeys = { all: ['tickets'] as const, detail: (id: string) => ['tickets', id] as const };
export const useTickets = () => useQuery({ queryKey: ticketKeys.all, queryFn: ticketsApi.list });
export const useTicket = (id: string) => useQuery({ queryKey: ticketKeys.detail(id), queryFn: () => ticketsApi.detail(id), enabled: Boolean(id) });
export const useCreateTicket = () => { const client = useQueryClient(); return useMutation({ mutationFn: (input: CreateTicketInput) => ticketsApi.create(input), onSuccess: (ticket) => { client.setQueryData(ticketKeys.detail(ticket.id), ticket); void client.invalidateQueries({ queryKey: ticketKeys.all }); } }); };
export const useAddComment = (id: string) => { const client = useQueryClient(); return useMutation({ mutationFn: (body: string) => ticketsApi.comment(id, body), onSuccess: (comment) => client.setQueryData(ticketKeys.detail(id), (old: ReturnType<typeof Object> | undefined) => old ? { ...old, comments: [...((old as { comments: unknown[] }).comments), comment] } : old) }); };
