import propertiesData from '../data/properties.json';
import usersData from '../data/users.json';
import analyticsData from '../data/analytics.json';
import activitiesData from '../data/activities.json';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const mockApi = {
  properties: {
    getAll: async () => {
      await delay(500);
      return { data: propertiesData, error: null };
    },
    getById: async (id: string) => {
      await delay(300);
      const property = propertiesData.find(p => p.id === id);
      return property ? { data: property, error: null } : { data: null, error: 'Property not found' };
    },
    getFeatured: async () => {
      await delay(400);
      const featured = propertiesData.filter(p => p.featured);
      return { data: featured, error: null };
    },
    search: async (query: string) => {
      await delay(600);
      const results = propertiesData.filter(p =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.location.toLowerCase().includes(query.toLowerCase())
      );
      return { data: results, error: null };
    },
  },

  users: {
    getAll: async () => {
      await delay(500);
      return { data: usersData, error: null };
    },
    getById: async (id: string) => {
      await delay(300);
      const user = usersData.find(u => u.id === id);
      return user ? { data: user, error: null } : { data: null, error: 'User not found' };
    },
    getByRole: async (role: string) => {
      await delay(400);
      const users = usersData.filter(u => u.role === role);
      return { data: users, error: null };
    },
  },

  analytics: {
    getRevenue: async () => {
      await delay(400);
      return { data: analyticsData.revenue, error: null };
    },
    getUserGrowth: async () => {
      await delay(400);
      return { data: analyticsData.userGrowth, error: null };
    },
    getPropertyViews: async () => {
      await delay(400);
      return { data: analyticsData.propertyViews, error: null };
    },
    getConversionRate: async () => {
      await delay(300);
      return { data: analyticsData.conversionRate, error: null };
    },
    getDashboardStats: async () => {
      await delay(500);
      return {
        data: {
          totalRevenue: 825000,
          totalUsers: 3450,
          totalProperties: 147,
          conversionRate: 3.8,
          revenueChange: 12.5,
          usersChange: 8.3,
          propertiesChange: 5.2,
          conversionChange: 18.75,
        },
        error: null,
      };
    },
  },

  activities: {
    getRecent: async (limit = 10) => {
      await delay(400);
      return { data: activitiesData.slice(0, limit), error: null };
    },
  },
};

export type Property = typeof propertiesData[0];
export type User = typeof usersData[0];
export type Activity = typeof activitiesData[0];
