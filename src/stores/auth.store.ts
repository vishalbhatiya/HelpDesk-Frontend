import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '@/types';

interface AuthState { user: User | null; token: string | null; setSession: (user: User, token: string) => void; logout: () => void; }
export const useAuthStore = create<AuthState>()(persist((set) => ({ user: null, token: null, setSession: (user, token) => { localStorage.setItem('helpdesk-token', token); set({ user, token }); }, logout: () => { localStorage.removeItem('helpdesk-token'); set({ user: null, token: null }); } }), { name: 'helpdesk-auth' }));
