import { useEffect, useState } from 'react';
import { DollarSign, Users, Home, TrendingUp, Eye, Clock } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Card } from '../components/Card';
import { KPICard } from '../components/KPICard';
import { mockApi, Property, Activity } from '../services/mockApi';
import { useTranslation } from '../i18n/useTranslation';

export const Dashboard = () => {
  const { t } = useTranslation();
  const [stats, setStats] = useState<any>(null);
  const [revenueData, setRevenueData] = useState<any[]>([]);
  const [topProperties, setTopProperties] = useState<Property[]>([]);
  const [recentActivities, setRecentActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const [statsRes, revenueRes, propertiesRes, activitiesRes] = await Promise.all([
        mockApi.analytics.getDashboardStats(),
        mockApi.analytics.getRevenue(),
        mockApi.properties.getFeatured(),
        mockApi.activities.getRecent(5),
      ]);

      if (statsRes.data) setStats(statsRes.data);
      if (revenueRes.data) setRevenueData(revenueRes.data);
      if (propertiesRes.data) setTopProperties(propertiesRes.data.slice(0, 4));
      if (activitiesRes.data) setRecentActivities(activitiesRes.data);
      setLoading(false);
    };

    fetchData();
  }, []);

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'property_viewed':
        return <Eye size={16} className="text-blue-500" />;
      case 'property_listed':
        return <Home size={16} className="text-green-500" />;
      case 'user_registered':
        return <Users size={16} className="text-purple-500" />;
      default:
        return <Clock size={16} className="text-gray-500" />;
    }
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = Math.floor((now.getTime() - date.getTime()) / 1000 / 60);

    if (diff < 60) return `${diff}m ago`;
    if (diff < 1440) return `${Math.floor(diff / 60)}h ago`;
    return `${Math.floor(diff / 1440)}d ago`;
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
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold text-primary">{t('dashboard.title')}</h1>
        <p className="text-secondary">{t('dashboard.welcome')}, John Anderson</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <KPICard
          title={t('dashboard.totalRevenue')}
          value={`$${(stats?.totalRevenue / 1000).toFixed(0)}K`}
          change={stats?.revenueChange || 0}
          icon={<DollarSign size={24} />}
          color="blue"
        />
        <KPICard
          title={t('dashboard.totalUsers')}
          value={stats?.totalUsers.toLocaleString()}
          change={stats?.usersChange || 0}
          icon={<Users size={24} />}
          color="green"
        />
        <KPICard
          title={t('dashboard.totalProperties')}
          value={stats?.totalProperties}
          change={stats?.propertiesChange || 0}
          icon={<Home size={24} />}
          color="purple"
        />
        <KPICard
          title={t('dashboard.conversionRate')}
          value={`${stats?.conversionRate}%`}
          change={stats?.conversionChange || 0}
          icon={<TrendingUp size={24} />}
          color="orange"
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <Card className="xl:col-span-2">
          <h2 className="text-xl font-semibold text-primary mb-6">{t('dashboard.revenueOverview')}</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(156, 163, 175, 0.2)" />
              <XAxis dataKey="month" stroke="rgb(var(--text-secondary))" />
              <YAxis stroke="rgb(var(--text-secondary))" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgb(var(--bg-primary))',
                  border: '1px solid rgb(var(--border-color))',
                  borderRadius: '0.5rem',
                }}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke="rgb(59, 130, 246)"
                strokeWidth={2}
                dot={{ fill: 'rgb(59, 130, 246)', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h2 className="text-xl font-semibold text-primary mb-6">{t('dashboard.recentActivity')}</h2>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3 pb-4 border-b border-custom last:border-0 last:pb-0">
                <div className="w-8 h-8 rounded-lg bg-tertiary flex items-center justify-center flex-shrink-0">
                  {getActivityIcon(activity.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-primary truncate">{activity.description}</p>
                  <p className="text-xs text-secondary mt-0.5">{activity.user}</p>
                  <p className="text-xs text-tertiary mt-0.5">{formatTime(activity.timestamp)}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <h2 className="text-xl font-semibold text-primary mb-6">{t('dashboard.topProperties')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {topProperties.map((property) => (
            <div
              key={property.id}
              className="group cursor-pointer rounded-lg overflow-hidden border border-custom hover:shadow-custom-lg transition-all"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={property.image}
                  alt={property.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-2 right-2 bg-blue-500 text-white px-2 py-1 rounded-md text-xs font-semibold">
                  {property.status}
                </div>
              </div>
              <div className="p-4 bg-primary">
                <h3 className="font-semibold text-primary mb-1 truncate">{property.name}</h3>
                <p className="text-sm text-secondary mb-2">{property.location}</p>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-blue-500">
                    ${(property.price / 1000).toFixed(0)}K
                  </span>
                  <div className="flex items-center gap-1 text-xs text-tertiary">
                    <Eye size={14} />
                    <span>{property.views}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
