import { Button, Result } from 'antd';
import { Link } from 'react-router-dom';
export function NotFoundPage() { return <main className="grid min-h-screen place-items-center bg-slate-50"><Result status="404" title="404" subTitle="The page you requested doesn't exist." extra={<Link to="/dashboard"><Button type="primary">Back to dashboard</Button></Link>} /></main>; }
