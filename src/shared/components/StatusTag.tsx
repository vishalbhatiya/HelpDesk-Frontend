import { Tag } from 'antd';
import type { TicketPriority, TicketStatus } from '@/types';

const colors: Record<TicketStatus | TicketPriority | 'Active' | 'Inactive', string> = { Open: 'gold', 'In Progress': 'blue', Resolved: 'green', Closed: 'default', Low: 'default', Medium: 'cyan', High: 'orange', Critical: 'red', Active: 'green', Inactive: 'default' };
export function StatusTag({ value }: { value: keyof typeof colors }) { return <Tag color={colors[value]} className="m-0 rounded-full px-2.5 py-0.5 font-medium">{value}</Tag>; }
