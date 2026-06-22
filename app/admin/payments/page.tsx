'use client';

import React, { useState, useEffect } from 'react';
import { AdminTableHeader, DataTable } from '@/components/admin/data-table';
import { getPayments } from '@/app/actions/admin';
import { LoadingSpinner, EmptyState, DashboardCard } from '@/components/admin/dashboard-card';
import { Search, Download } from 'lucide-react';

interface Payment {
  id: string;
  amount: number;
  currency: string;
  status: string;
  provider: string;
  transactionId?: string;
  createdAt: Date;
  application?: { user: { fullName: string; email: string } };
  order?: {
    orderNumber: string;
    user: { fullName: string; email: string };
  };
}

const statusColors: Record<string, string> = {
  PENDING: 'bg-yellow-100 text-yellow-800',
  SUCCESS: 'bg-green-100 text-green-800',
  FAILED: 'bg-red-100 text-red-800',
  REFUNDED: 'bg-gray-100 text-gray-800',
};

export default function PaymentsPage() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [stats, setStats] = useState({
    totalRevenue: 0,
    successfulPayments: 0,
    pendingPayments: 0,
    failedPayments: 0,
  });

  useEffect(() => {
    loadPayments();
  }, [searchTerm, filterStatus]);

  const loadPayments = async () => {
    setIsLoading(true);
    try {
      const result = await getPayments({
        search: searchTerm,
        status: filterStatus,
      });
      setPayments(result.data);

      // Calculate stats
      const successful = result.data.filter((p: Payment) => p.status === 'SUCCESS');
      const revenue = successful.reduce(
        (acc: number, p: Payment) => acc + Number(p.amount),
        0
      );

      setStats({
        totalRevenue: revenue,
        successfulPayments: successful.length,
        pendingPayments: result.data.filter((p: Payment) => p.status === 'PENDING')
          .length,
        failedPayments: result.data.filter((p: Payment) => p.status === 'FAILED')
          .length,
      });
    } catch (error) {
      console.error('Error loading payments:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleExportCSV = () => {
    const csv = [
      ['Payment ID', 'Amount', 'Status', 'Provider', 'Date'],
      ...payments.map((p) => [
        p.id,
        `${p.currency} ${Number(p.amount).toFixed(2)}`,
        p.status,
        p.provider,
        new Date(p.createdAt).toLocaleDateString(),
      ]),
    ]
      .map((row) => row.join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `payments_${new Date().toISOString()}.csv`;
    a.click();
  };

  if (isLoading && payments.length === 0) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <AdminTableHeader
        title="Payments"
        description="Payment history and revenue tracking"
        action={
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
          >
            <Download size={20} />
            Export CSV
          </button>
        }
      />

      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <DashboardCard
          title="Total Revenue"
          value={`₹${stats.totalRevenue.toLocaleString('en-IN', {
            minimumFractionDigits: 2,
          })}`}
          color="blue"
        />
        <DashboardCard
          title="Successful Payments"
          value={stats.successfulPayments}
          color="green"
        />
        <DashboardCard
          title="Pending Payments"
          value={stats.pendingPayments}
          color="orange"
        />
        <DashboardCard
          title="Failed Payments"
          value={stats.failedPayments}
          color="orange"
        />
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col gap-4 rounded-lg border border-gray-200 bg-white p-4 md:flex-row md:items-center">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search payments..."
              className="w-full rounded-lg border border-gray-300 bg-white py-2 pl-10 pr-4 text-sm focus:border-blue-500 focus:outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <select
          className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm focus:border-blue-500 focus:outline-none"
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="">All Statuses</option>
          <option value="PENDING">Pending</option>
          <option value="SUCCESS">Success</option>
          <option value="FAILED">Failed</option>
          <option value="REFUNDED">Refunded</option>
        </select>
      </div>

      {/* Payments Table */}
      {payments.length === 0 ? (
        <div className="rounded-lg border border-gray-200 bg-white">
          <EmptyState
            title="No payments found"
            description="No payments match your filters"
          />
        </div>
      ) : (
        <div className="rounded-lg border border-gray-200 bg-white">
          <DataTable<Payment>
            columns={[
              {
                header: 'Payment ID',
                accessor: (row) => row.id.slice(0, 8),
              },
              {
                header: 'Amount',
                accessor: (row) =>
                  `${row.currency} ${Number(row.amount).toLocaleString('en-IN', {
                    minimumFractionDigits: 2,
                  })}`,
              },
              {
                header: 'Customer',
                accessor: (row) =>
                  row.application?.user.fullName ||
                  row.order?.user.fullName ||
                  'N/A',
              },
              {
                header: 'Type',
                accessor: (row) =>
                  row.application ? 'Application' : 'Order',
              },
              {
                header: 'Status',
                accessor: (row) => (
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-sm font-semibold ${
                      statusColors[row.status] || 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {row.status}
                  </span>
                ),
              },
              {
                header: 'Provider',
                accessor: (row) => row.provider,
              },
              {
                header: 'Date',
                accessor: (row) =>
                  new Date(row.createdAt).toLocaleDateString(),
              },
            ]}
            data={payments}
          />
        </div>
      )}
    </div>
  );
}
