'use client';

import React, { useState, useEffect } from 'react';
import { AdminTableHeader, DataTable } from '@/components/admin/data-table';
import { getApplications, updateApplicationStatus } from '@/app/actions/admin';
import { LoadingSpinner, EmptyState } from '@/components/admin/dashboard-card';
import { Search, Filter, Eye, Check, X } from 'lucide-react';

interface Application {
  id: string;
  user: { fullName: string; email: string };
  status: string;
  city: string;
  createdAt: Date;
}

const statusColors: Record<string, string> = {
  PENDING: 'bg-yellow-100 text-yellow-800',
  UNDER_REVIEW: 'bg-blue-100 text-blue-800',
  APPROVED: 'bg-green-100 text-green-800',
  REJECTED: 'bg-red-100 text-red-800',
};

export default function ApplicationsPage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    loadApplications();
  }, [searchTerm, filterStatus]);

  const loadApplications = async () => {
    setIsLoading(true);
    try {
      const result = await getApplications({
        search: searchTerm,
        status: filterStatus,
      });
      setApplications(result.data);
    } catch (error) {
      console.error('Error loading applications:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatusChange = async (appId: string, newStatus: string) => {
    try {
      await updateApplicationStatus(appId, newStatus);
      await loadApplications();
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const handleViewDetails = (app: Application) => {
    setSelectedApp(app);
    setShowModal(true);
  };

  if (isLoading && applications.length === 0) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <AdminTableHeader
        title="Franchise Applications"
        description="Manage and review franchise applications"
      />

      {/* Search and Filter */}
      <div className="flex flex-col gap-4 rounded-lg border border-gray-200 bg-white p-4 md:flex-row md:items-center">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name or email..."
              className="w-full rounded-lg border border-gray-300 bg-white py-2 pl-10 pr-4 text-sm focus:border-blue-500 focus:outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="flex gap-2">
          <Filter className="h-5 w-5 text-gray-400" />
          <select
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm focus:border-blue-500 focus:outline-none"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="">All Statuses</option>
            <option value="PENDING">Pending</option>
            <option value="UNDER_REVIEW">Under Review</option>
            <option value="APPROVED">Approved</option>
            <option value="REJECTED">Rejected</option>
          </select>
        </div>
      </div>

      {/* Table */}
      {applications.length === 0 ? (
        <div className="rounded-lg border border-gray-200 bg-white">
          <EmptyState
            title="No applications found"
            description="No franchise applications match your filters"
          />
        </div>
      ) : (
        <div className="rounded-lg border border-gray-200 bg-white">
          <DataTable<Application>
            columns={[
              {
                header: 'Applicant Name',
                accessor: (row) => row.user.fullName,
              },
              {
                header: 'Email',
                accessor: (row) => row.user.email,
              },
              {
                header: 'City',
                accessor: 'city',
              },
              {
                header: 'Status',
                accessor: (row) => (
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-sm font-semibold ${
                      statusColors[row.status] || 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {row.status.replace(/_/g, ' ')}
                  </span>
                ),
              },
              {
                header: 'Applied Date',
                accessor: (row) =>
                  new Date(row.createdAt).toLocaleDateString(),
              },
            ]}
            data={applications}
            actions={(row) => (
              <div className="flex gap-2">
                <button
                  onClick={() => handleViewDetails(row)}
                  className="inline-flex items-center gap-1 rounded-lg bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700 hover:bg-blue-200"
                >
                  <Eye size={16} />
                  View
                </button>
              </div>
            )}
          />
        </div>
      )}

      {/* Details Modal */}
      {showModal && selectedApp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="w-full max-w-2xl rounded-lg bg-white p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">
                Application Details
              </h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Applicant Name
                </label>
                <p className="mt-1 text-gray-900">{selectedApp.user.fullName}</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Email
                </label>
                <p className="mt-1 text-gray-900">{selectedApp.user.email}</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  City
                </label>
                <p className="mt-1 text-gray-900">{selectedApp.city}</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Current Status
                </label>
                <p
                  className={`mt-1 inline-block rounded-full px-3 py-1 text-sm font-semibold ${
                    statusColors[selectedApp.status] ||
                    'bg-gray-100 text-gray-800'
                  }`}
                >
                  {selectedApp.status.replace(/_/g, ' ')}
                </p>
              </div>

              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => {
                    handleStatusChange(selectedApp.id, 'APPROVED');
                    setShowModal(false);
                  }}
                  className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700"
                >
                  <Check size={18} />
                  Approve
                </button>
                <button
                  onClick={() => {
                    handleStatusChange(selectedApp.id, 'REJECTED');
                    setShowModal(false);
                  }}
                  className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700"
                >
                  <X size={18} />
                  Reject
                </button>
                <button
                  onClick={() => {
                    handleStatusChange(selectedApp.id, 'UNDER_REVIEW');
                    setShowModal(false);
                  }}
                  className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                >
                  Mark as Under Review
                </button>
                <button
                  onClick={() => setShowModal(false)}
                  className="rounded-lg border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-50"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
