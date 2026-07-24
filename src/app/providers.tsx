import { ConfigProvider, App as AntApp } from 'antd';
import { QueryClientProvider } from '@tanstack/react-query';
import type { PropsWithChildren } from 'react';
import { queryClient } from '@/lib/queryClient';

export function AppProviders({ children }: PropsWithChildren) {
  return <QueryClientProvider client={queryClient}><ConfigProvider theme={{ token: { colorPrimary: '#2563eb', colorText: '#0f172a', colorTextSecondary: '#64748b', colorBorder: '#dbe2ea', borderRadius: 10, borderRadiusLG: 16, colorBgLayout: '#f8fafc', fontFamily: 'Inter, ui-sans-serif, system-ui', controlOutlineWidth: 3 }, components: { Button: { controlHeight: 40, fontWeight: 600 }, Input: { controlHeight: 42, activeShadow: '0 0 0 3px rgba(37, 99, 235, 0.10)' }, Select: { controlHeight: 42, activeOutlineColor: 'rgba(37, 99, 235, 0.10)' }, Table: { headerBg: '#f8fafc', headerColor: '#64748b', rowHoverBg: '#f8fbff' } } }}><AntApp>{children}</AntApp></ConfigProvider></QueryClientProvider>;
}
