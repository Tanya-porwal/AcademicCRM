import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Users, GitBranch, Brain, Mail,
  CheckSquare, Calendar, FileText, BarChart3, Bell,
  GraduationCap, LogOut, ChevronRight, Sparkles,
} from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { useDataStore } from '@/store/dataStore';
import clsx from 'clsx';

const navGroups = [
  {
    label: 'Main',
    items: [
      { to: '/dashboard',        icon: LayoutDashboard, label: 'Dashboard' },
      { to: '/leads',            icon: Users,           label: 'Leads' },
      { to: '/pipeline',         icon: GitBranch,       label: 'Sales Pipeline' },
    ],
  },
  {
    label: 'AI Tools',
    items: [
      { to: '/ai-intelligence',  icon: Brain,           label: 'AI Intelligence',    badge: 'AI' },
      { to: '/outreach',         icon: Mail,            label: 'Outreach Generator', badge: 'AI' },
    ],
  },
  {
    label: 'Activities',
    items: [
      { to: '/follow-ups',       icon: CheckSquare,     label: 'Follow-Ups' },
      { to: '/meetings',         icon: Calendar,        label: 'Meetings' },
      { to: '/proposals',        icon: FileText,        label: 'Proposals' },
    ],
  },
  {
    label: 'Insights',
    items: [
      { to: '/reports',          icon: BarChart3,       label: 'Reports' },
      { to: '/notifications',    icon: Bell,            label: 'Notifications' },
    ],
  },
];

export default function Sidebar({ collapsed, onToggle }) {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const getUnreadCount = useDataStore((s) => s.getUnreadCount);
  const unread = getUnreadCount();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside
      className={clsx(
        'fixed top-0 left-0 h-screen z-30 flex flex-col bg-slate-900 border-r border-slate-700/50',
        'transition-all duration-300 ease-in-out',
        collapsed ? 'w-16' : 'w-[260px]'
      )}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 h-16 border-b border-slate-700/50 flex-shrink-0">
        <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-brand-600 shadow-lg shadow-brand-600/30 flex-shrink-0">
          <GraduationCap className="w-5 h-5 text-white" />
        </div>
        {!collapsed && (
          <div className="overflow-hidden">
            <div className="text-sm font-bold text-white whitespace-nowrap">AcademiaCRM</div>
            <div className="text-[10px] text-slate-500 whitespace-nowrap">B2B Sales Intelligence</div>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-4">
        {navGroups.map((group) => (
          <div key={group.label}>
            {!collapsed && (
              <div className="px-3 mb-1 text-[10px] font-bold uppercase tracking-widest text-slate-600">
                {group.label}
              </div>
            )}
            <div className="space-y-0.5">
              {group.items.map(({ to, icon: Icon, label, badge }) => (
                <NavLink
                  key={to}
                  to={to}
                  className={({ isActive }) =>
                    clsx('nav-item group relative', isActive && 'active')
                  }
                  title={collapsed ? label : undefined}
                >
                  <div className="relative flex-shrink-0">
                    <Icon className="w-4 h-4" />
                    {/* Notification dot for notifications */}
                    {to === '/notifications' && unread > 0 && (
                      <span className="absolute -top-1 -right-1 w-2 h-2 bg-rose-500 rounded-full notification-dot" />
                    )}
                  </div>
                  {!collapsed && (
                    <>
                      <span className="flex-1 text-sm">{label}</span>
                      {badge === 'AI' && (
                        <span className="flex items-center gap-0.5 px-1.5 py-0.5 bg-violet-600/30 text-violet-300 text-[9px] font-bold rounded-full border border-violet-500/30">
                          <Sparkles className="w-2.5 h-2.5" />AI
                        </span>
                      )}
                      {to === '/notifications' && unread > 0 && (
                        <span className="ml-auto px-1.5 py-0.5 bg-rose-600 text-white text-[10px] font-bold rounded-full min-w-[18px] text-center">
                          {unread > 9 ? '9+' : unread}
                        </span>
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* User & Collapse */}
      <div className="border-t border-slate-700/50 p-2 space-y-1 flex-shrink-0">
        {/* User profile */}
        {!collapsed && (
          <div className="flex items-center gap-3 px-3 py-2 rounded-lg">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-400 to-violet-600 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
              {user?.name?.charAt(0).toUpperCase() || 'A'}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-semibold text-slate-200 truncate">{user?.name || 'Admin User'}</div>
              <div className="text-[10px] text-slate-500 truncate">{user?.role || 'Administrator'}</div>
            </div>
          </div>
        )}
        <button
          onClick={handleLogout}
          className={clsx(
            'nav-item w-full text-rose-400 hover:text-rose-300 hover:bg-rose-500/10',
            collapsed && 'justify-center'
          )}
        >
          <LogOut className="w-4 h-4" />
          {!collapsed && <span>Logout</span>}
        </button>
        <button
          onClick={onToggle}
          className="nav-item w-full justify-center text-slate-500 hover:text-slate-300"
        >
          <ChevronRight className={clsx('w-4 h-4 transition-transform duration-300', collapsed ? 'rotate-0' : 'rotate-180')} />
        </button>
      </div>
    </aside>
  );
}
