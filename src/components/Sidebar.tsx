import { useState } from 'react';
import {
  LayoutDashboard,
  BarChart3,
  FolderKanban,
  Home,
  Users,
  Mail,
  Calendar,
  FileText,
  Settings,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useTranslation } from '../i18n/useTranslation';

interface SidebarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

interface MenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

export const Sidebar = ({ currentPage, onPageChange, collapsed, onToggleCollapse }: SidebarProps) => {
  const { t } = useTranslation();

  const menuItems: MenuItem[] = [
    { id: 'dashboard', label: t('common.dashboard'), icon: <LayoutDashboard size={20} /> },
    { id: 'analytics', label: t('common.analytics'), icon: <BarChart3 size={20} /> },
    { id: 'projects', label: t('common.projects'), icon: <FolderKanban size={20} /> },
    { id: 'properties', label: t('common.properties'), icon: <Home size={20} /> },
    { id: 'users', label: t('common.users'), icon: <Users size={20} /> },
    { id: 'inbox', label: t('common.inbox'), icon: <Mail size={20} /> },
    { id: 'calendar', label: t('common.calendar'), icon: <Calendar size={20} /> },
    { id: 'forms', label: t('common.forms'), icon: <FileText size={20} /> },
    { id: 'settings', label: t('common.settings'), icon: <Settings size={20} /> },
  ];

  return (
    <aside
      className={`fixed top-0 ${collapsed ? 'ltr:left-0 rtl:right-0' : 'ltr:left-0 rtl:right-0'} h-screen bg-primary border-r border-custom transition-all duration-300 z-30 ${
        collapsed ? 'w-20' : 'w-72'
      } animate-slide-in`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-between h-18 px-6 py-4 border-b border-custom">
          {!collapsed && (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-500 flex items-center justify-center">
                <LayoutDashboard className="text-white" size={24} />
              </div>
              <div>
                <h1 className="text-xl font-bold text-primary">Admin</h1>
                <p className="text-xs text-secondary"> Dashboard</p>
              </div>
            </div>
          )}
          {collapsed && (
            <div className="w-10 h-10 rounded-lg bg-blue-500 flex items-center justify-center mx-auto">
              <LayoutDashboard className="text-white" size={24} />
            </div>
          )}
        </div>

        <button
          onClick={onToggleCollapse}
          className="absolute -right-3 top-20 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white hover:bg-blue-600 transition-colors shadow-lg"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>

        <nav className="flex-1 overflow-y-auto scrollbar-thin py-6">
          <ul className="space-y-1 px-3">
            {menuItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => onPageChange(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                    currentPage === item.id
                      ? 'bg-blue-500 text-white shadow-md'
                      : 'text-secondary hover:bg-tertiary hover:text-primary'
                  } ${collapsed ? 'justify-center' : ''}`}
                  aria-current={currentPage === item.id ? 'page' : undefined}
                >
                  <span className="flex-shrink-0">{item.icon}</span>
                  {!collapsed && <span className="font-medium">{item.label}</span>}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="p-4 border-t border-custom">
          {!collapsed && (
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-primary mb-1">Need Help?</h3>
              <p className="text-xs text-secondary mb-3">Check our documentation</p>
              <button className="w-full text-xs bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition-colors">
                View Docs
              </button>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};
