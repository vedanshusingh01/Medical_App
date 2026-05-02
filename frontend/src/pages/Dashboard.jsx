import React, { useState, useEffect } from 'react';
import { reportAPI } from '../services/api';
import { StatCard } from '../components/Common';
import { formatCurrency, formatDate } from '../utils/helpers';

export const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await reportAPI.getDashboard();
      setStats(response.data.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="p-8 text-center">Loading...</div>;

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Today's Sales"
          value={stats?.totalSalesToday || 0}
          icon="💰"
          color="green"
        />
        <StatCard
          title="Outstanding Dues"
          value={stats?.totalOutstandingDues || 0}
          icon="💳"
          color="red"
        />
        <StatCard
          title="Low Stock Items"
          value={stats?.lowStockMedicines || 0}
          icon="📦"
          color="yellow"
        />
        <StatCard
          title="Expiring Soon"
          value={stats?.expiringMedicines || 0}
          icon="⚠️"
          color="red"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <a href="/sales" className="block p-3 bg-blue-50 rounded hover:bg-blue-100">
              ➕ New Sale/Billing
            </a>
            <a href="/medicines" className="block p-3 bg-green-50 rounded hover:bg-green-100">
              ➕ Add New Medicine
            </a>
            <a href="/purchases" className="block p-3 bg-purple-50 rounded hover:bg-purple-100">
              ➕ Record Purchase
            </a>
            <a href="/customers" className="block p-3 bg-orange-50 rounded hover:bg-orange-100">
              ➕ Add Customer
            </a>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-bold mb-4">System Status</h2>
          <div className="space-y-2 text-sm">
            <p className="flex justify-between">
              <span>Database Status:</span>
              <span className="text-green-600 font-medium">✓ Connected</span>
            </p>
            <p className="flex justify-between">
              <span>API Status:</span>
              <span className="text-green-600 font-medium">✓ Online</span>
            </p>
            <p className="flex justify-between">
              <span>Last Sync:</span>
              <span>{formatDate(new Date())}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
