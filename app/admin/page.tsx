'use client';

import React, { useState, useEffect } from 'react';
import { DashboardCard, LoadingSpinner } from '@/components/admin/dashboard-card';
import { DataTable, AdminTableHeader } from '@/components/admin/data-table';
import { BarChart2, TrendingUp } from 'lucide-react';

interface ChartData {
  month: string;
  revenue: number;
  orders: number;
}

interface RecentActivity {
  id: string;
  type: 'order' | 'application' | 'payment';
  description: string;
  timestamp: Date;
  status: string;
}

// Sample data
const chartData: ChartData[] = [
  { month: 'Jan', revenue: 45000, orders: 120 },
  { month: 'Feb', revenue: 52000, orders: 145 },
  { month: 'Mar', revenue: 48000, orders: 132 },
  { month: 'Apr', revenue: 61000, orders: 165 },
  { month: 'May', revenue: 58000, orders: 155 },
  { month: 'Jun', revenue: 72000, orders: 188 },
];

const recentActivity: RecentActivity[] = [
  {
    id: '1',
    type: 'order',
    description: 'Order #1001 placed by John Doe',
    timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
    status: 'Completed',
  },
  {
    id: '2',
    type: 'application',
    description: 'New franchise application from Jane Smith',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    status: 'Pending Review',
  },
  {
    id: '3',
    type: 'payment',
    description: 'Payment received for Order #999',
    timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
    status: 'Success',
  },
  {
    id: '4',
    type: 'order',
    description: 'Order #1000 shipped',
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
    status: 'In Transit',
  },
];

export default function AdminDashboard() {
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState({
    totalRevenue: 390000,
    totalOrders: 905,
    totalCustomers: 234,
    totalApplications: 45,
    approvedFranchises: 12,
    pendingApplications: 8,
  });

  useEffect(() => {
    // Simulate data loading
    setTimeout(() => setIsLoading(false), 500);
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-2 text-gray-600">
          Welcome back! Here's what's happening with your business today.
        </p>
      </div>

      {/* Dashboard Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <DashboardCard
          title="Total Revenue"
          value={`₹${stats.totalRevenue.toLocaleString()}`}
          change={12.5}
          icon={<TrendingUp />}
          color="blue"
        />
        <DashboardCard
          title="Total Orders"
          value={stats.totalOrders}
          change={8.2}
          icon={<BarChart2 />}
          color="green"
        />
        <DashboardCard
          title="Total Customers"
          value={stats.totalCustomers}
          change={5.1}
          color="purple"
        />
        <DashboardCard
          title="Total Applications"
          value={stats.totalApplications}
          change={15.3}
          color="orange"
        />
        <DashboardCard
          title="Approved Franchises"
          value={stats.approvedFranchises}
          change={20}
          color="green"
        />
        <DashboardCard
          title="Pending Applications"
          value={stats.pendingApplications}
          color="orange"
        />
      </div>

      {/* Charts Section */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Revenue Chart */}
        <div className="rounded-lg border border-gray-200 bg-white p-6">
          <h3 className="mb-4 text-lg font-semibold text-gray-900">
            Revenue Trend
          </h3>
          <div className="space-y-4">
            {chartData.map((data) => (
              <div key={data.month}>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">{data.month}</span>
                  <span className="font-semibold text-gray-900">
                    ₹{(data.revenue / 1000).toFixed(0)}K
                  </span>
                </div>
                <div className="mt-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-600 rounded-full"
                    style={{
                      width: `${(data.revenue / 80000) * 100}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Applications Chart */}
        <div className="rounded-lg border border-gray-200 bg-white p-6">
          <h3 className="mb-4 text-lg font-semibold text-gray-900">
            Applications Trend
          </h3>
          <div className="space-y-4">
            {chartData.map((data) => (
              <div key={data.month}>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">{data.month}</span>
                  <span className="font-semibold text-gray-900">
                    {data.orders} apps
                  </span>
                </div>
                <div className="mt-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-green-600 rounded-full"
                    style={{
                      width: `${(data.orders / 200) * 100}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="rounded-lg border border-gray-200 bg-white p-6">
        <AdminTableHeader
          title="Recent Activity"
          description="Latest transactions and activities"
        />
        <DataTable<RecentActivity>
          columns={[
            {
              header: 'Type',
              accessor: (row) => (
                <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-800 capitalize">
                  {row.type}
                </span>
              ),
            },
            {
              header: 'Description',
              accessor: 'description',
            },
            {
              header: 'Status',
              accessor: (row) => (
                <span className="inline-block rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-800">
                  {row.status}
                </span>
              ),
            },
            {
              header: 'Time',
              accessor: (row) => {
                const diff = Math.floor(
                  (Date.now() - row.timestamp.getTime()) / (1000 * 60)
                );
                if (diff < 60) return `${diff}m ago`;
                if (diff < 1440) return `${Math.floor(diff / 60)}h ago`;
                return `${Math.floor(diff / 1440)}d ago`;
              },
            },
          ]}
          data={recentActivity}
        />
      </div>
    </div>
  );
}
