import { Button, Empty, Input, Select, Table } from 'antd';
import { ArrowUpRight, Filter, Plus, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTickets } from '../api/tickets.queries';
import { PageHeader } from '@/shared/components/PageHeader';
import { ErrorState } from '@/shared/components/ErrorState';
import { StatusTag } from '@/shared/components/StatusTag';
import { formatDate } from '@/shared/utils/format';
import type { Ticket } from '@/types';

export function TicketsPage() {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [priority, setPriority] = useState('all');
  const query = useTickets();
  const filtered = useMemo(() => (query.data ?? []).filter((ticket) => (`${ticket.number} ${ticket.subject}`.toLowerCase().includes(search.toLowerCase())) && (status === 'all' || ticket.status === status) && (priority === 'all' || ticket.priority === priority)), [query.data, search, status, priority]);
  const hasFilters = Boolean(search) || status !== 'all' || priority !== 'all';

  if (query.isError) return <ErrorState retry={() => void query.refetch()} />;

  const clearFilters = () => { setSearch(''); setStatus('all'); setPriority('all'); };
  const columns = [
    { title: 'Ticket', render: (_: unknown, row: Ticket) => <Link to={`/tickets/${row.id}`} className="group block"><span className="font-semibold text-slate-800 transition group-hover:text-brand-600">#{row.number}</span><span className="mt-1 block max-w-xs truncate text-xs text-slate-500">{row.subject}</span></Link> },
    { title: 'Category', dataIndex: 'category', render: (value: string) => <span className="text-slate-600">{value}</span> },
    { title: 'Priority', dataIndex: 'priority', render: (value: Ticket['priority']) => <StatusTag value={value} /> },
    { title: 'Assigned to', dataIndex: 'assignedTo' },
    { title: 'Status', dataIndex: 'status', render: (value: Ticket['status']) => <StatusTag value={value} /> },
    { title: 'Created', dataIndex: 'createdAt', render: formatDate },
    { title: '', render: (_: unknown, row: Ticket) => <Link to={`/tickets/${row.id}`}><Button type="text" size="small" className="!text-slate-500 hover:!text-brand-600" icon={<ArrowUpRight size={16} />} aria-label={`View ticket ${row.number}`} /></Link> },
  ];

  return <>
    <PageHeader title="All tickets" subtitle="Search, filter, and manage every support request from one focused queue." actions={<Link to="/tickets/new"><Button type="primary" icon={<Plus size={17} />}>Create ticket</Button></Link>} />
    <section className="page-card overflow-hidden">
      <div className="border-b border-slate-100 bg-slate-50/60 p-4 sm:p-5">
        <div className="mb-3 flex items-center justify-between"><div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500"><Filter size={14} />Filters</div><span className="rounded-full bg-white px-2.5 py-1 text-xs font-medium text-slate-500 shadow-sm ring-1 ring-slate-200">{filtered.length} {filtered.length === 1 ? 'result' : 'results'}</span></div>
        <div className="flex flex-col gap-3 md:flex-row"><Input allowClear prefix={<Search size={16} className="text-slate-400" />} placeholder="Search ticket number or subject" value={search} onChange={(event) => setSearch(event.target.value)} className="md:max-w-md" /><div className="flex flex-1 flex-col gap-3 sm:flex-row md:justify-end"><Select value={status} onChange={setStatus} className="sm:w-44" options={[{ value: 'all', label: 'All statuses' }, ...['Open', 'In Progress', 'Resolved', 'Closed'].map((value) => ({ value, label: value }))]} /><Select value={priority} onChange={setPriority} className="sm:w-44" options={[{ value: 'all', label: 'All priorities' }, ...['Low', 'Medium', 'High', 'Critical'].map((value) => ({ value, label: value }))]} />{hasFilters && <Button type="text" icon={<X size={15} />} onClick={clearFilters}>Clear</Button>}</div></div>
      </div>
      <Table rowKey="id" loading={query.isLoading} columns={columns} dataSource={filtered} scroll={{ x: 900 }} locale={{ emptyText: <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={hasFilters ? 'No tickets match these filters' : 'No tickets yet'} /> }} pagination={{ pageSize: 7, showSizeChanger: false, showTotal: (total) => `${total} tickets` }} />
    </section>
  </>;
}
