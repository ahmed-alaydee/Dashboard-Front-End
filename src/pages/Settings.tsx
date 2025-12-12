import { useState } from 'react';
import { User, Bell, Shield, Palette, Globe, Save } from 'lucide-react';
import { Card } from '../components/Card';
import { useTheme } from '../hooks/useTheme';
import { useTranslation } from '../i18n/useTranslation';

export const Settings = () => {
  const { t, language, setLanguage } = useTranslation();
  const { theme, direction, setTheme, setDirection } = useTheme();
  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    { id: 'profile', label: 'Profile', icon: <User size={18} /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell size={18} /> },
    { id: 'security', label: 'Security', icon: <Shield size={18} /> },
    { id: 'appearance', label: 'Appearance', icon: <Palette size={18} /> },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-primary">{t('common.settings')}</h1>
        <p className="text-secondary mt-1">Manage your account settings and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <Card padding="sm" className="lg:col-span-1 h-fit">
          <nav className="space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  activeTab === tab.id
                    ? 'bg-blue-500 text-white'
                    : 'text-secondary hover:bg-tertiary hover:text-primary'
                }`}
              >
                {tab.icon}
                <span className="font-medium">{tab.label}</span>
              </button>
            ))}
          </nav>
        </Card>

        <div className="lg:col-span-3">
          {activeTab === 'profile' && (
            <Card>
              <h2 className="text-xl font-semibold text-primary mb-6">Profile Settings</h2>
              <div className="space-y-6">
                <div className="flex items-center gap-6">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-3xl font-bold">
                    JA
                  </div>
                  <div className="flex-1">
                    <button className="btn-primary mb-2">Upload Photo</button>
                    <p className="text-xs text-secondary">JPG, PNG or GIF. Max 2MB</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-primary mb-2">First Name</label>
                    <input type="text" defaultValue="John" className="input-field" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-primary mb-2">Last Name</label>
                    <input type="text" defaultValue="Anderson" className="input-field" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-primary mb-2">Email</label>
                    <input type="email" defaultValue="john.anderson@example.com" className="input-field" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-primary mb-2">Phone</label>
                    <input type="tel" defaultValue="+1 (555) 123-4567" className="input-field" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-primary mb-2">Bio</label>
                    <textarea rows={4} className="input-field" defaultValue="Real estate professional with 10+ years of experience." />
                  </div>
                </div>

                <div className="flex gap-3">
                  <button className="btn-primary flex items-center gap-2">
                    <Save size={18} />
                    <span>{t('common.save')}</span>
                  </button>
                  <button className="px-4 py-2 rounded-lg border border-custom hover:bg-tertiary transition-colors">
                    {t('common.cancel')}
                  </button>
                </div>
              </div>
            </Card>
          )}

          {activeTab === 'notifications' && (
            <Card>
              <h2 className="text-xl font-semibold text-primary mb-6">Notification Preferences</h2>
              <div className="space-y-4">
                {[
                  { id: 'email', label: 'Email Notifications', description: 'Receive email updates about your activity' },
                  { id: 'push', label: 'Push Notifications', description: 'Receive push notifications on your devices' },
                  { id: 'sms', label: 'SMS Notifications', description: 'Receive text messages for important updates' },
                  { id: 'marketing', label: 'Marketing Emails', description: 'Receive promotional and marketing emails' },
                ].map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-4 border border-custom rounded-lg">
                    <div>
                      <h3 className="font-medium text-primary">{item.label}</h3>
                      <p className="text-sm text-secondary mt-1">{item.description}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
                    </label>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {activeTab === 'security' && (
            <Card>
              <h2 className="text-xl font-semibold text-primary mb-6">Security Settings</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-medium text-primary mb-4">Change Password</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-primary mb-2">Current Password</label>
                      <input type="password" className="input-field" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-primary mb-2">New Password</label>
                      <input type="password" className="input-field" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-primary mb-2">Confirm New Password</label>
                      <input type="password" className="input-field" />
                    </div>
                    <button className="btn-primary">Update Password</button>
                  </div>
                </div>

                <div className="pt-6 border-t border-custom">
                  <h3 className="font-medium text-primary mb-4">Two-Factor Authentication</h3>
                  <p className="text-sm text-secondary mb-4">Add an extra layer of security to your account</p>
                  <button className="btn-primary">Enable 2FA</button>
                </div>
              </div>
            </Card>
          )}

          {activeTab === 'appearance' && (
            <Card>
              <h2 className="text-xl font-semibold text-primary mb-6">Appearance Settings</h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-primary mb-3">Theme</label>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      onClick={() => setTheme('light')}
                      className={`p-4 border-2 rounded-lg transition-all ${
                        theme === 'light' ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-custom'
                      }`}
                    >
                      <div className="w-full h-24 bg-white rounded border border-gray-200 mb-3"></div>
                      <p className="font-medium text-primary">Light</p>
                    </button>
                    <button
                      onClick={() => setTheme('dark')}
                      className={`p-4 border-2 rounded-lg transition-all ${
                        theme === 'dark' ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-custom'
                      }`}
                    >
                      <div className="w-full h-24 bg-gray-900 rounded border border-gray-700 mb-3"></div>
                      <p className="font-medium text-primary">Dark</p>
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-primary mb-3">Language</label>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value as 'en' | 'ar')}
                    className="input-field max-w-xs"
                  >
                    <option value="en">English</option>
                    <option value="ar">العربية (Arabic)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-primary mb-3">Text Direction</label>
                  <div className="flex gap-4">
                    <button
                      onClick={() => setDirection('ltr')}
                      className={`px-6 py-3 rounded-lg border-2 transition-all ${
                        direction === 'ltr' ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-custom'
                      }`}
                    >
                      Left to Right
                    </button>
                    <button
                      onClick={() => setDirection('rtl')}
                      className={`px-6 py-3 rounded-lg border-2 transition-all ${
                        direction === 'rtl' ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-custom'
                      }`}
                    >
                      Right to Left
                    </button>
                  </div>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};
