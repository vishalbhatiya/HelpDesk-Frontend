import { Avatar, Badge, Button, Drawer, Dropdown, Layout, Menu, type MenuProps } from 'antd';
import { Bell, ChevronDown, CircleGauge, CirclePlus, LogOut, Menu as MenuIcon, ShieldCheck, Sparkles, Tags, TicketCheck, UserRound, UsersRound } from 'lucide-react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/stores/auth.store';
import { useUiStore } from '@/stores/ui.store';
import { initials } from '@/shared/utils/format';

const navItems: MenuProps['items'] = [
  { key: '/dashboard', icon: <CircleGauge size={18} />, label: <Link to="/dashboard">Dashboard</Link> },
  { key: '/tickets', icon: <TicketCheck size={18} />, label: <Link to="/tickets">All tickets</Link> },
  { key: '/tickets/new', icon: <CirclePlus size={18} />, label: <Link to="/tickets/new">Create ticket</Link> },
  { type: 'group', label: 'ADMINISTRATION', children: [
    { key: '/admin/users', icon: <UsersRound size={18} />, label: <Link to="/admin/users">Users</Link> },
    { key: '/admin/roles', icon: <ShieldCheck size={18} />, label: <Link to="/admin/roles">Roles & permissions</Link> },
    { key: '/admin/categories', icon: <Tags size={18} />, label: <Link to="/admin/categories">Categories</Link> },
  ] },
];

function Brand({ compact = false }: { compact?: boolean }) {
  return <Link to="/dashboard" className={`flex h-20 items-center gap-3 border-b border-white/10 ${compact ? 'justify-center px-3' : 'px-5'}`}>
    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-blue-400 to-brand-600 text-lg font-black text-white shadow-lg shadow-blue-950/30">H</span>
    {!compact && <span><span className="block text-base font-bold text-white">Helpdesk</span><span className="text-xs text-slate-400">Support workspace</span></span>}
  </Link>;
}

function Sidebar({ mobile = false }: { mobile?: boolean }) {
  const collapsed = useUiStore((s) => s.sidebarCollapsed);
  const setMobileOpen = useUiStore((s) => s.setMobileOpen);
  const location = useLocation();
  const user = useAuthStore((s) => s.user);
  const expanded = mobile || !collapsed;

  return <div className="app-sidebar flex h-full flex-col bg-slate-950">
    <Brand compact={!mobile && collapsed} />
    <Menu mode="inline" selectedKeys={[location.pathname]} items={navItems} className="mt-3 flex-1 px-2" inlineCollapsed={!mobile && collapsed} onClick={() => mobile && setMobileOpen(false)} />
    <div className="border-t border-white/10 p-3"><div className={`flex items-center gap-3 rounded-xl bg-white/[.06] p-2.5 ${expanded ? '' : 'justify-center'}`}>
      <Avatar className="shrink-0 bg-brand-500 font-semibold text-white">{initials(user?.name ?? 'User')}</Avatar>
      {expanded && <div className="min-w-0"><div className="truncate text-sm font-semibold text-white">{user?.name ?? 'Helpdesk user'}</div><div className="truncate text-xs text-slate-400">{user?.role ?? 'Team member'}</div></div>}
    </div></div>
  </div>;
}

const routeNames: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/tickets': 'All tickets',
  '/profile': 'My profile',
  '/admin/users': 'Users',
  '/admin/roles': 'Roles & permissions',
  '/admin/categories': 'Categories',
};

export function AppLayout() {
  const { sidebarCollapsed, mobileOpen, toggleSidebar, setMobileOpen } = useUiStore();
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();
  const location = useLocation();
  const pageName = location.pathname === '/tickets/new' ? 'Create ticket' : location.pathname.startsWith('/tickets/') ? 'Ticket details' : routeNames[location.pathname] ?? 'Helpdesk';
  const userMenu: MenuProps['items'] = [
    { key: 'profile', icon: <UserRound size={16} />, label: 'My profile', onClick: () => navigate('/profile') },
    { type: 'divider' },
    { key: 'logout', icon: <LogOut size={16} />, label: 'Sign out', danger: true, onClick: () => { logout(); navigate('/login'); } },
  ];

  return <Layout className="min-h-screen">
    <Layout.Sider width={256} collapsedWidth={80} collapsed={sidebarCollapsed} theme="dark" className="!fixed bottom-0 left-0 top-0 z-20 hidden overflow-hidden border-r border-slate-800 lg:block"><Sidebar /></Layout.Sider>
    <Drawer placement="left" width={280} open={mobileOpen} onClose={() => setMobileOpen(false)} styles={{ body: { padding: 0 }, content: { background: '#020617' } }} closable={false}><Sidebar mobile /></Drawer>
    <Layout className={`app-canvas transition-[margin] duration-200 ${sidebarCollapsed ? 'lg:ml-20' : 'lg:ml-64'}`}>
      <header className="sticky top-0 z-10 flex h-[72px] items-center justify-between border-b border-slate-200/80 bg-white/85 px-4 backdrop-blur-xl sm:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <Button type="text" className="shrink-0 !bg-slate-100 hover:!bg-slate-200" icon={<MenuIcon size={19} />} onClick={() => window.innerWidth < 1024 ? setMobileOpen(true) : toggleSidebar()} aria-label="Toggle navigation" />
          <div className="min-w-0"><div className="truncate text-sm font-semibold text-slate-900">{pageName}</div><div className="hidden items-center gap-1.5 text-xs text-slate-400 sm:flex"><Sparkles size={12} className="text-amber-500" />Welcome back, {user?.name.split(' ')[0] ?? 'there'}</div></div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <Badge dot offset={[-3, 3]}><Button type="text" shape="circle" className="!bg-slate-100 hover:!bg-slate-200" icon={<Bell size={18} />} aria-label="Notifications" /></Badge>
          <span className="hidden h-8 w-px bg-slate-200 sm:block" />
          <Dropdown menu={{ items: userMenu }} trigger={['click']}><button className="flex items-center gap-2 rounded-xl p-1.5 transition hover:bg-slate-100"><Avatar className="bg-gradient-to-br from-brand-500 to-brand-700 shadow-sm">{initials(user?.name ?? 'User')}</Avatar><span className="hidden text-left md:block"><span className="block max-w-32 truncate text-sm font-semibold">{user?.name}</span><span className="block text-xs text-slate-400">{user?.role}</span></span><ChevronDown size={15} className="hidden text-slate-400 sm:block" /></button></Dropdown>
        </div>
      </header>
      <Layout.Content className="p-4 sm:p-6 lg:p-8"><div className="mx-auto max-w-[1440px]"><Outlet /></div></Layout.Content>
    </Layout>
  </Layout>;
}
