import { Button, Result } from 'antd';
export function ErrorState({ retry }: { retry?: () => void }) { return <div className="page-card"><Result status="error" title="We couldn't load this page" subTitle="Check your connection and try again." extra={retry && <Button type="primary" onClick={retry}>Try again</Button>} /></div>; }
