import { Skeleton } from 'antd';
export function LoadingState() { return <div className="page-card p-6"><Skeleton active paragraph={{ rows: 6 }} /></div>; }
