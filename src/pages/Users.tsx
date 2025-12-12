import { useEffect, useState } from 'react';
import { Search, Download, MoreVertical, Mail, Phone } from 'lucide-react';
import { Card } from '../components/Card';
import { mockApi, User } from '../services/mockApi';
import { useTranslation } from '../i18n/useTranslation';

export const Users = () => {
  const { t } = useTranslation();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      const { data } = await mockApi.users.getAll();
      if (data) setUsers(data);
      setLoading(false);
    };

    fetchUsers();
  }, []);

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'Admin':
        return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30';
      case 'Agent':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-800';
    }
  };

  const getStatusBadgeColor = (status: string) => {
    return status === 'Active'
      ? 'bg-green-100 text-green-700 dark:bg-green-900/30'
      : 'bg-red-100 text-red-700 dark:bg-red-900/30';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-primary">{t('users.title')}</h1>
          <p className="text-secondary mt-1">Manage users and permissions</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <span>+</span>
          <span>{t('users.addUser')}</span>
        </button>
      </div>

      <Card>
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-tertiary" size={20} />
            <input
              type="text"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-10"
            />
          </div>
          <button className="btn-primary flex items-center gap-2">
            <Download size={18} />
            <span className="hidden sm:inline">Export</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-custom">
                <th className="text-left py-4 px-4 text-sm font-semibold text-primary">User</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-primary hidden md:table-cell">Contact</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-primary">Role</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-primary">Status</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-primary hidden lg:table-cell">Joined</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-primary hidden xl:table-cell">Properties</th>
                <th className="text-right py-4 px-4 text-sm font-semibold text-primary">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id} className="border-b border-custom hover:bg-secondary transition-colors">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div>
                        <p className="font-medium text-primary">{user.name}</p>
                        <p className="text-sm text-secondary md:hidden">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4 hidden md:table-cell">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 text-sm text-secondary">
                        <Mail size={14} />
                        <span>{user.email}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-secondary">
                        <Phone size={14} />
                        <span>{user.phone}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getRoleBadgeColor(user.role)}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadgeColor(user.status)}`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-sm text-secondary hidden lg:table-cell">{user.joinedDate}</td>
                  <td className="py-4 px-4 text-sm text-secondary hidden xl:table-cell">{user.propertiesManaged}</td>
                  <td className="py-4 px-4">
                    <button className="p-2 hover:bg-tertiary rounded-lg transition-colors ml-auto flex">
                      <MoreVertical size={18} className="text-secondary" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
