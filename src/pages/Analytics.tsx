import { useEffect, useState } from 'react';
import { TrendingUp, Eye, DollarSign, Users as UsersIcon } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card } from '../components/Card';
import { KPICard } from '../components/KPICard';
import { mockApi } from '../services/mockApi';
import { useTranslation } from '../i18n/useTranslation';

export const Analytics = () => {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(true);
  const [revenueData, setRevenueData] = useState<any[]>([]);
  const [userGrowthData, setUserGrowthData] = useState<any[]>([]);
  const [propertyViewsData, setPropertyViewsData] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const [revenueRes, userGrowthRes, viewsRes] = await Promise.all([
        mockApi.analytics.getRevenue(),
        mockApi.analytics.getUserGrowth(),
        mockApi.analytics.getPropertyViews(),
      ]);

      if (revenueRes.data) setRevenueData(revenueRes.data);
      if (userGrowthRes.data) setUserGrowthData(userGrowthRes.data);
      if (viewsRes.data) setPropertyViewsData(viewsRes.data);
      setLoading(false);
    };

    fetchData();
  }, []);

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-primary">{t('analytics.title')}</h1>
        <p className="text-secondary mt-1">Performance metrics and insights</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <KPICard
          title="Total Revenue"
          value="$95K"
          change={12.5}
          icon={<DollarSign size={24} />}
          color="blue"
        />
        <KPICard
          title="Total Views"
          value="6.2K"
          change={8.3}
          icon={<Eye size={24} />}
          color="green"
        />
        <KPICard
          title="Active Users"
          value="3,450"
          change={15.2}
          icon={<UsersIcon size={24} />}
          color="purple"
        />
        <KPICard
          title="Growth Rate"
          value="23.8%"
          change={5.4}
          icon={<TrendingUp size={24} />}
          color="orange"
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-xl font-semibold text-primary mb-6">Revenue Trend</h2>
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
              <Legend />
              <Line
                type="monotone"
                dataKey="value"
                stroke="rgb(59, 130, 246)"
                strokeWidth={3}
                name="Revenue"
                dot={{ fill: 'rgb(59, 130, 246)', r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h2 className="text-xl font-semibold text-primary mb-6">User Growth</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={userGrowthData}>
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
              <Legend />
              <Bar dataKey="users" fill="rgb(16, 185, 129)" name="Users" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <Card>
        <h2 className="text-xl font-semibold text-primary mb-6">Property Views Distribution</h2>
        <div className="flex flex-col lg:flex-row items-center gap-8">
          <ResponsiveContainer width="100%" height={300} className="lg:w-1/2">
            <PieChart>
              <Pie
                data={propertyViewsData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="views"
              >
                {propertyViewsData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>

          <div className="flex-1 w-full lg:w-1/2">
            <div className="space-y-4">
              {propertyViewsData.map((item, index) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-4 h-4 rounded"
                      style={{ backgroundColor: COLORS[index % COLORS.length] }}
                    ></div>
                    <span className="text-sm text-primary font-medium">{item.name}</span>
                  </div>
                  <span className="text-sm font-semibold text-secondary">{item.views} views</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};
