import { useState, useRef, useEffect } from 'react';
import { Search, Bell, User, Sun, Moon, Languages, Menu, LogOut } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { useTranslation } from '../i18n/useTranslation';

interface TopbarProps {
  onMobileMenuToggle: () => void;
}

export const Topbar = ({ onMobileMenuToggle }: TopbarProps) => {
  const { theme, toggleTheme, direction, toggleDirection } = useTheme();
  const { language, setLanguage, t } = useTranslation();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const notifications = [
    { id: 1, title: 'New property listing', message: 'Luxury Villa in Beverly Hills', time: '5m ago' },
    { id: 2, title: 'User registered', message: 'Emily Rodriguez joined', time: '1h ago' },
    { id: 3, title: 'Property sold', message: 'Suburban Family Home', time: '3h ago' },
  ];

  return (
    <header className="sticky top-0 h-18 bg-primary border-b border-custom px-6 py-4 z-20 flex items-center justify-between">
      <div className="flex items-center gap-4 flex-1">
        <button
          onClick={onMobileMenuToggle}
          className="lg:hidden text-secondary hover:text-primary transition-colors p-2"
          aria-label="Toggle mobile menu"
        >
          <Menu size={24} />
        </button>

        <div className="flex-1 max-w-xl">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-tertiary" size={20} />
            <input
              type="text"
              placeholder={t('common.search')}
              className="w-full bg-secondary border border-custom rounded-lg pl-11 pr-4 py-2.5 text-sm text-primary placeholder-tertiary focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              aria-label="Search"
            />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={toggleTheme}
          className="p-2.5 rounded-lg hover:bg-tertiary text-secondary hover:text-primary transition-all"
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>

        <button
          onClick={toggleDirection}
          className="p-2.5 rounded-lg hover:bg-tertiary text-secondary hover:text-primary transition-all"
          aria-label={`Switch to ${direction === 'ltr' ? 'RTL' : 'LTR'} mode`}
        >
          <Languages size={20} />
        </button>

        <div className="relative" ref={notificationRef}>
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2.5 rounded-lg hover:bg-tertiary text-secondary hover:text-primary transition-all relative"
            aria-label="Notifications"
            aria-expanded={showNotifications}
          >
            <Bell size={20} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-primary border border-custom rounded-xl shadow-custom-xl animate-fade-in">
              <div className="p-4 border-b border-custom">
                <h3 className="font-semibold text-primary">{t('common.notifications')}</h3>
              </div>
              <div className="max-h-96 overflow-y-auto scrollbar-thin">
                {notifications.map((notif) => (
                  <div
                    key={notif.id}
                    className="p-4 hover:bg-secondary transition-colors cursor-pointer border-b border-custom last:border-0"
                  >
                    <h4 className="font-medium text-sm text-primary mb-1">{notif.title}</h4>
                    <p className="text-xs text-secondary mb-1">{notif.message}</p>
                    <span className="text-xs text-tertiary">{notif.time}</span>
                  </div>
                ))}
              </div>
              <div className="p-3 border-t border-custom">
                <button className="w-full text-sm text-blue-500 hover:text-blue-600 font-medium">
                  View all notifications
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="relative" ref={userMenuRef}>
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="flex items-center gap-3 p-1.5 rounded-lg hover:bg-tertiary transition-all"
            aria-label="User menu"
            aria-expanded={showUserMenu}
          >
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-semibold text-sm">
              JA
            </div>
          </button>

          {showUserMenu && (
            <div className="absolute right-0 mt-2 w-56 bg-primary border border-custom rounded-xl shadow-custom-xl animate-fade-in">
              <div className="p-4 border-b border-custom">
                <p className="font-semibold text-primary">John Anderson</p>
                <p className="text-xs text-secondary">john@example.com</p>
              </div>
              <div className="p-2">
                <button
                  onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
                  className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-secondary text-secondary hover:text-primary transition-all text-sm"
                >
                  <Languages size={16} />
                  <span>{language === 'en' ? 'العربية' : 'English'}</span>
                </button>
                <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-secondary text-secondary hover:text-primary transition-all text-sm">
                  <User size={16} />
                  <span>{t('common.profile')}</span>
                </button>
                <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-secondary text-secondary hover:text-primary transition-all text-sm">
                  <Settings size={16} />
                  <span>{t('common.settings')}</span>
                </button>
              </div>
              <div className="p-2 border-t border-custom">
                <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 transition-all text-sm">
                  <LogOut size={16} />
                  <span>{t('common.logout')}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
