import axios, { type AxiosAdapter, type AxiosResponse } from 'axios';
import { categories, currentUser, roles, tickets, users } from '@/mocks/data';

const delay = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms));
const mockAdapter: AxiosAdapter = async (config) => {
  await delay();
  const path = config.url ?? '';
  const method = (config.method ?? 'get').toLowerCase();
  let data: unknown;
  if (path === '/auth/login' && method === 'post') data = { success: true, data: { accessToken: 'demo-token', user: { id: currentUser.id, email: currentUser.email, name: currentUser.name, role: 'SUPER_ADMIN', department: currentUser.department, employeeCode: currentUser.employeeCode, status: currentUser.status } } };
  else if (path === '/auth/register' && method === 'post') data = { success: true, data: { message: 'Account created successfully' } };
  else if (path === '/tickets' && method === 'get') data = tickets;
  else if (path === '/tickets' && method === 'post') {
    const body = typeof config.data === 'string' ? JSON.parse(config.data) : config.data;
    data = { ...body, id: String(Date.now()), number: `TKT-2026-${String(249 + tickets.length).padStart(4, '0')}`, status: 'Open', assignedTo: 'Unassigned', createdBy: currentUser.name, createdAt: new Date().toISOString(), comments: [], history: [] };
  } else if (/^\/tickets\/.+\/comments$/.test(path) && method === 'post') {
    const body = typeof config.data === 'string' ? JSON.parse(config.data) : config.data;
    data = { id: String(Date.now()), author: currentUser.name, body: body.body, createdAt: new Date().toISOString() };
  } else if (path.startsWith('/tickets/')) data = tickets.find((ticket) => ticket.id === path.split('/')[2]);
  else if (path === '/users') data = users;
  else if (path === '/categories') data = categories;
  else if (path === '/roles') data = roles;
  else if (path === '/profile' && method === 'put') data = typeof config.data === 'string' ? JSON.parse(config.data) : config.data;
  else data = { message: 'Not found' };
  const response: AxiosResponse = { data, status: data ? 200 : 404, statusText: data ? 'OK' : 'Not Found', headers: {}, config };
  return response;
};

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? '/api',
  timeout: 10_000,
  withCredentials: true,
  adapter: import.meta.env.VITE_USE_MOCK_API === 'false' ? undefined : mockAdapter,
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('helpdesk-token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

apiClient.interceptors.response.use((response) => response, (error) => Promise.reject(error));
