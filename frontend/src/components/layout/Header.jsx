import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Search, Bell, Sun, Moon, Menu } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { useDataStore } from '@/store/dataStore';
import clsx from 'clsx';

// Map route paths to human-readable titles
const pageTitles = {
  '/dashboard':       { title: 'Dashboard', subtitle: 'Welcome back! Here\'s your sales overview.' },
  '/leads':           { title: 'Lead Management', subtitle: 'Manage and track your institution leads.' },
  '/pipeline':        { title: 'Sales Pipeline', subtitle: 'Visual kanban board of your sales funnel.' },
  '/ai-intelligence': { title: 'AI Lead Intelligence', subtitle: 'AI-powered lead scoring and insights.' },
  '/outreach':        { title: 'AI Outreach Generator', subtitle: 'Generate personalized emails and proposals.' },
  '/follow-ups':      { title: 'Follow-Up Tracker', subtitle: 'Manage all pending and scheduled follow-ups.' },
  '/meetings':        { title: 'Meeting Management', subtitle: 'Schedule, track, and review meetings.' },
  '/proposals':       { title: 'Proposals', subtitle: 'Create and track your sales proposals.' },
  '/reports':         { title: 'Reports & Analytics', subtitle: 'Download and view performance reports.' },
  '/notifications':   { title: 'Notifications', subtitle: 'Stay updated on all CRM activities.' },
};

export default function Header({ onMenuClick }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const getUnreadCount = useDataStore((s) => s.getUnreadCount);
  const unread = getUnreadCount();

  const page = pageTitles[location.pathname] || { title: 'AcademiaCRM', subtitle: '' };

  return (
    <header className="h-16 bg-slate-900/80 backdrop-blur-sm border-b border-slate-700/50 flex items-center justify-between px-6 sticky top-0 z-20">
      {/* Left: page title */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-700/60 lg:hidden transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-base font-bold text-slate-100 leading-none">{page.title}</h1>
          <p className="text-xs text-slate-500 mt-0.5">{page.subtitle}</p>
        </div>
      </div>

      {/* Right: actions */}
      <div className="flex items-center gap-2">
        {/* Notification bell */}
        <button
          onClick={() => navigate('/notifications')}
          className="relative p-2 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-700/60 transition-colors"
          aria-label="Notifications"
        >
          <Bell className="w-5 h-5" />
          {unread > 0 && (
            <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 rounded-full text-[9px] font-bold text-white flex items-center justify-center">
              {unread > 9 ? '9+' : unread}
            </span>
          )}
        </button>

        {/* User avatar */}
        <div className="flex items-center gap-2.5 pl-2 ml-1 border-l border-slate-700">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-400 to-violet-600 flex items-center justify-center text-xs font-bold text-white shadow-lg">
            {user?.name?.charAt(0).toUpperCase() || 'A'}
          </div>
          <div className="hidden sm:block">
            <div className="text-xs font-semibold text-slate-200">{user?.name || 'Admin'}</div>
            <div className="text-[10px] text-slate-500">{user?.role || 'Administrator'}</div>
          </div>
        </div>
      </div>
    </header>
  );
}
