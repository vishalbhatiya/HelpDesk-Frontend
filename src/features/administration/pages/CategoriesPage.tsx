import { Button, Table } from 'antd';
import { Plus } from 'lucide-react';
import { PageHeader } from '@/shared/components/PageHeader';
import { StatusTag } from '@/shared/components/StatusTag';
import { useCategories } from '../api/administration.queries';
import type { Category } from '@/types';
export function CategoriesPage() { const query = useCategories(); const columns = [{ title: 'Category', dataIndex: 'name', render: (v: string) => <strong>{v}</strong> }, { title: 'Description', dataIndex: 'description' }, { title: 'Total tickets', dataIndex: 'ticketCount' }, { title: 'Status', dataIndex: 'status', render: (v: Category['status']) => <StatusTag value={v} /> }, { title: '', render: () => <Button size="small">Edit</Button> }]; return <><PageHeader title="Categories" subtitle="Organize incoming requests for accurate routing and reporting." actions={<Button type="primary" icon={<Plus size={16} />}>Add category</Button>} /><section className="page-card overflow-hidden"><Table rowKey="id" loading={query.isLoading} columns={columns} dataSource={query.data} scroll={{ x: 700 }} pagination={false} /></section></>; }
