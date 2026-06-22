'use client';

import React, { useState } from 'react';
import { AdminTableHeader } from '@/components/admin/data-table';
import { DashboardCard } from '@/components/admin/dashboard-card';
import { Download } from 'lucide-react';

interface Report {
  period: string;
  totalOrders: number;
  totalRevenue: number;
  averageOrderValue: number;
  newCustomers: number;
}

// Sample reports data
const salesReport: Report[] = [
  {
    period: 'January 2026',
    totalOrders: 120,
    totalRevenue: 450000,
    averageOrderValue: 3750,
    newCustomers: 25,
  },
  {
    period: 'February 2026',
    totalOrders: 145,
    totalRevenue: 520000,
    averageOrderValue: 3586,
    newCustomers: 32,
  },
  {
    period: 'March 2026',
    totalOrders: 132,
    totalRevenue: 480000,
    averageOrderValue: 3636,
    newCustomers: 28,
  },
  {
    period: 'April 2026',
    totalOrders: 165,
    totalRevenue: 610000,
    averageOrderValue: 3697,
    newCustomers: 35,
  },
  {
    period: 'May 2026',
    totalOrders: 155,
    totalRevenue: 580000,
    averageOrderValue: 3742,
    newCustomers: 30,
  },
  {
    period: 'June 2026',
    totalOrders: 188,
    totalRevenue: 720000,
    averageOrderValue: 3829,
    newCustomers: 42,
  },
];

const franchiseReport = [
  {
    period: 'Active Franchises',
    value: 12,
    growth: 8.3,
  },
  {
    period: 'Applications Pending',
    value: 8,
    growth: -5.0,
  },
  {
    period: 'Applications Approved',
    value: 45,
    growth: 12.5,
  },
  {
    period: 'Applications Rejected',
    value: 5,
    growth: 0,
  },
];

export default function ReportsPage() {
  const [activeTab, setActiveTab] = useState<'sales' | 'revenue' | 'franchise'>(
    'sales'
  );

  const handleExportCSV = (reportType: string) => {
    let csv = '';
    const filename = `${reportType}_report_${new Date().toISOString()}.csv`;

    if (reportType === 'sales') {
      csv = [
        ['Period', 'Total Orders', 'Total Revenue', 'Average Order Value', 'New Customers'],
        ...salesReport.map((r) => [
          r.period,
          r.totalOrders,
          r.totalRevenue,
          r.averageOrderValue,
          r.newCustomers,
        ]),
      ]
        .map((row) => row.join(','))
        .join('\n');
    } else if (reportType === 'franchise') {
      csv = [
        ['Metric', 'Value', 'Growth %'],
        ...franchiseReport.map((r) => [r.period, r.value, r.growth]),
      ]
        .map((row) => row.join(','))
        .join('\n');
    }

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
  };

  const handleExportExcel = (reportType: string) => {
    // Simplified Excel export (can be enhanced with a library like xlsx)
    handleExportCSV(reportType);
  };

  return (
    <div className="space-y-6">
      <AdminTableHeader
        title="Reports"
        description="View and export business reports"
      />

      {/* Tabs */}
      <div className="flex gap-2 border-b border-gray-200">
        {(['sales', 'revenue', 'franchise'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 font-medium ${
              activeTab === tab
                ? 'border-b-2 border-blue-600 text-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)} Report
          </button>
        ))}
      </div>

      {/* Sales Report */}
      {activeTab === 'sales' && (
        <div className="space-y-6">
          <div className="flex justify-end gap-2">
            <button
              onClick={() => handleExportCSV('sales')}
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            >
              <Download size={20} />
              Export CSV
            </button>
            <button
              onClick={() => handleExportExcel('sales')}
              className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700"
            >
              <Download size={20} />
              Export Excel
            </button>
          </div>

          <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr className="border-b border-gray-200">
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                    Period
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                    Total Orders
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                    Total Revenue
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                    Average Order Value
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                    New Customers
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {salesReport.map((report, idx) => (
                  <tr key={idx} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {report.period}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {report.totalOrders}
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                      ₹{report.totalRevenue.toLocaleString('en-IN')}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      ₹{report.averageOrderValue.toLocaleString('en-IN')}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {report.newCustomers}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Revenue Report */}
      {activeTab === 'revenue' && (
        <div className="space-y-6">
          <div className="flex justify-end gap-2">
            <button
              onClick={() => handleExportCSV('revenue')}
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            >
              <Download size={20} />
              Export CSV
            </button>
            <button
              onClick={() => handleExportExcel('revenue')}
              className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700"
            >
              <Download size={20} />
              Export Excel
            </button>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {salesReport.map((report, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-gray-200 bg-white p-6"
              >
                <h3 className="text-sm font-medium text-gray-700">
                  {report.period}
                </h3>
                <p className="mt-2 text-2xl font-bold text-gray-900">
                  ₹{(report.totalRevenue / 100000).toFixed(1)}L
                </p>
                <div className="mt-4 space-y-2 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span>Orders:</span>
                    <span className="font-medium">{report.totalOrders}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Avg Order:</span>
                    <span className="font-medium">
                      ₹{report.averageOrderValue.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>New Customers:</span>
                    <span className="font-medium">
                      {report.newCustomers}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Franchise Report */}
      {activeTab === 'franchise' && (
        <div className="space-y-6">
          <div className="flex justify-end gap-2">
            <button
              onClick={() => handleExportCSV('franchise')}
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            >
              <Download size={20} />
              Export CSV
            </button>
            <button
              onClick={() => handleExportExcel('franchise')}
              className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700"
            >
              <Download size={20} />
              Export Excel
            </button>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {franchiseReport.map((item, idx) => (
              <DashboardCard
                key={idx}
                title={item.period}
                value={item.value}
                change={item.growth}
                color={item.value > 10 ? 'green' : 'orange'}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
