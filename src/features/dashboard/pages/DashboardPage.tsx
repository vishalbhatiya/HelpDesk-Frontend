import { Avatar, Button, Progress, Table, Timeline } from 'antd';
import { ArrowRight, CircleCheck, Clock3, Plus, Ticket, TimerReset, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeader } from '@/shared/components/PageHeader';
import { LoadingState } from '@/shared/components/LoadingState';
import { StatusTag } from '@/shared/components/StatusTag';
import { useTickets } from '@/features/tickets/api/tickets.queries';
import { formatDate, initials } from '@/shared/utils/format';
import type { Ticket as TicketType } from '@/types';

const statStyle = ['bg-blue-50 text-blue-600', 'bg-amber-50 text-amber-600', 'bg-violet-50 text-violet-600', 'bg-emerald-50 text-emerald-600'];
const statAccent = ['bg-blue-500', 'bg-amber-500', 'bg-violet-500', 'bg-emerald-500'];

export function DashboardPage() {
  const { data = [], isLoading } = useTickets();
  if (isLoading) return <LoadingState />;

  const counts = {
    open: data.filter((ticket) => ticket.status === 'Open').length,
    progress: data.filter((ticket) => ticket.status === 'In Progress').length,
    resolved: data.filter((ticket) => ['Resolved', 'Closed'].includes(ticket.status)).length,
  };
  const stats = [
    { label: 'Total tickets', value: data.length, change: 'All requests', icon: Ticket },
    { label: 'Open tickets', value: counts.open, change: 'Needs attention', icon: Clock3 },
    { label: 'In progress', value: counts.progress, change: 'Currently being handled', icon: TimerReset },
    { label: 'Resolved', value: counts.resolved, change: 'Successfully completed', icon: CircleCheck },
  ];
  const percent = (value: number) => data.length ? Math.round((value / data.length) * 100) : 0;
  const columns = [
    { title: 'Ticket', render: (_: unknown, row: TicketType) => <Link to={`/tickets/${row.id}`} className="group"><strong className="text-slate-800 transition group-hover:text-brand-600">#{row.number}</strong><span className="mt-1 block max-w-xs truncate text-xs text-slate-500">{row.subject}</span></Link> },
    { title: 'Priority', dataIndex: 'priority', render: (value: TicketType['priority']) => <StatusTag value={value} /> },
    { title: 'Status', dataIndex: 'status', render: (value: TicketType['status']) => <StatusTag value={value} /> },
    { title: 'Assigned to', dataIndex: 'assignedTo', render: (value: string) => <span className="flex items-center gap-2"><Avatar size="small" className="bg-slate-100 text-xs font-semibold text-slate-600">{initials(value)}</Avatar>{value}</span> },
    { title: 'Created', dataIndex: 'createdAt', render: formatDate },
  ];

  return <>
    <PageHeader title="Dashboard" subtitle="Monitor workload, spot urgent requests, and keep your support operation moving." actions={<Link to="/tickets/new"><Button type="primary" icon={<Plus size={17} />}>Create ticket</Button></Link>} />
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat, index) => <article key={stat.label} className="page-card lift-card relative overflow-hidden p-5"><span className={`absolute inset-x-0 top-0 h-1 ${statAccent[index]}`} /><div className="flex items-start justify-between"><div><p className="text-sm font-medium text-slate-500">{stat.label}</p><strong className="mt-2 block text-3xl font-bold tracking-tight text-slate-950">{stat.value}</strong></div><span className={`grid h-11 w-11 place-items-center rounded-xl ${statStyle[index]}`}><stat.icon size={21} /></span></div><p className="mt-4 flex items-center gap-1.5 text-xs text-slate-500">{index === 3 && <TrendingUp size={14} className="text-emerald-500" />}{stat.change}</p></article>)}
    </section>
    <section className="mt-6 grid gap-6 xl:grid-cols-[1.5fr_1fr]">
      <article className="page-card p-6"><div className="mb-6"><h2 className="section-title">Ticket status overview</h2><p className="mt-1 text-sm text-slate-500">Current distribution across the workflow</p></div><div className="space-y-5">{[
        { name: 'Open', value: counts.open, color: '#f59e0b' },
        { name: 'In progress', value: counts.progress, color: '#2563eb' },
        { name: 'Resolved', value: counts.resolved, color: '#10b981' },
      ].map((item) => <div key={item.name}><div className="mb-2 flex justify-between text-sm"><span className="font-medium text-slate-600">{item.name}</span><span className="text-slate-400"><strong className="text-slate-800">{item.value}</strong> · {percent(item.value)}%</span></div><Progress percent={percent(item.value)} showInfo={false} strokeColor={item.color} trailColor="#f1f5f9" /></div>)}</div></article>
      <article className="page-card p-6"><h2 className="section-title">Recent activity</h2><p className="mb-6 mt-1 text-sm text-slate-500">Latest actions across the workspace</p><Timeline items={[{ color: 'blue', children: <><strong className="text-sm">Ticket #TKT-0248 created</strong><p className="mt-1 text-xs text-slate-400">Vishal · 10 minutes ago</p></> }, { color: 'purple', children: <><strong className="text-sm">Ticket assigned to Rahul</strong><p className="mt-1 text-xs text-slate-400">Admin · 25 minutes ago</p></> }, { color: 'green', children: <><strong className="text-sm">Ticket #TKT-0243 resolved</strong><p className="mt-1 text-xs text-slate-400">Priya · 1 hour ago</p></> }]} /></article>
    </section>
    <section className="page-card mt-6 overflow-hidden"><div className="flex items-center justify-between border-b border-slate-100 p-6"><div><h2 className="section-title">Recent tickets</h2><p className="mt-1 text-sm text-slate-500">The latest incoming support requests</p></div><Link to="/tickets" className="flex items-center gap-1 text-sm font-semibold text-brand-600 transition hover:gap-2">View all <ArrowRight size={15} /></Link></div><Table rowKey="id" columns={columns} dataSource={data.slice(0, 5)} pagination={false} scroll={{ x: 700 }} /></section>
  </>;
}
