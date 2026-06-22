'use client';

import React, { useState, useEffect } from 'react';
import { AdminTableHeader, DataTable } from '@/components/admin/data-table';
import { getCustomers } from '@/app/actions/admin';
import { LoadingSpinner, EmptyState } from '@/components/admin/dashboard-card';
import { Search, Eye } from 'lucide-react';

interface Customer {
  id: string;
  fullName: string;
  email: string;
  mobile: string;
  createdAt: Date;
  customerProfile?: {
    totalOrders: number;
    totalSpent: number;
    loyaltyPoints: number;
    companyName?: string;
  };
}

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    loadCustomers();
  }, [searchTerm]);

  const loadCustomers = async () => {
    setIsLoading(true);
    try {
      const result = await getCustomers({
        search: searchTerm,
      });
      setCustomers(result.data);
    } catch (error) {
      console.error('Error loading customers:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleViewProfile = (customer: Customer) => {
    setSelectedCustomer(customer);
    setShowModal(true);
  };

  if (isLoading && customers.length === 0) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <AdminTableHeader
        title="Customers"
        description="View and manage customer profiles"
      />

      {/* Search */}
      <div className="rounded-lg border border-gray-200 bg-white p-4">
        <div className="relative">
          <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search customers by name or email..."
            className="w-full rounded-lg border border-gray-300 bg-white py-2 pl-10 pr-4 text-sm focus:border-blue-500 focus:outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Customers Table */}
      {customers.length === 0 ? (
        <div className="rounded-lg border border-gray-200 bg-white">
          <EmptyState
            title="No customers found"
            description="No customers match your search"
          />
        </div>
      ) : (
        <div className="rounded-lg border border-gray-200 bg-white">
          <DataTable<Customer>
            columns={[
              {
                header: 'Name',
                accessor: 'fullName',
              },
              {
                header: 'Email',
                accessor: 'email',
              },
              {
                header: 'Phone',
                accessor: 'mobile',
              },
              {
                header: 'Total Orders',
                accessor: (row) =>
                  row.customerProfile?.totalOrders || 0,
              },
              {
                header: 'Total Spent',
                accessor: (row) =>
                  `₹${Number(row.customerProfile?.totalSpent || 0).toLocaleString(
                    'en-IN',
                    { minimumFractionDigits: 2 }
                  )}`,
              },
              {
                header: 'Joined',
                accessor: (row) =>
                  new Date(row.createdAt).toLocaleDateString(),
              },
            ]}
            data={customers}
            actions={(customer) => (
              <button
                onClick={() => handleViewProfile(customer)}
                className="inline-flex items-center gap-1 rounded-lg bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700 hover:bg-blue-200"
              >
                <Eye size={16} />
                View
              </button>
            )}
          />
        </div>
      )}

      {/* Customer Profile Modal */}
      {showModal && selectedCustomer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="w-full max-w-2xl rounded-lg bg-white p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">
                Customer Profile
              </h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Full Name
                  </label>
                  <p className="mt-1 text-gray-900">{selectedCustomer.fullName}</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Email
                  </label>
                  <p className="mt-1 text-gray-900">{selectedCustomer.email}</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Phone
                  </label>
                  <p className="mt-1 text-gray-900">{selectedCustomer.mobile}</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Joined
                  </label>
                  <p className="mt-1 text-gray-900">
                    {new Date(selectedCustomer.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>

              {selectedCustomer.customerProfile && (
                <div className="border-t pt-4">
                  <h3 className="mb-3 text-lg font-semibold text-gray-900">
                    Account Statistics
                  </h3>
                  <div className="grid gap-4 md:grid-cols-3">
                    <div className="rounded-lg bg-blue-50 p-4">
                      <p className="text-sm text-gray-600">Total Orders</p>
                      <p className="text-2xl font-bold text-blue-600">
                        {selectedCustomer.customerProfile.totalOrders}
                      </p>
                    </div>

                    <div className="rounded-lg bg-green-50 p-4">
                      <p className="text-sm text-gray-600">Total Spent</p>
                      <p className="text-2xl font-bold text-green-600">
                        ₹{Number(
                          selectedCustomer.customerProfile.totalSpent
                        ).toLocaleString('en-IN', {
                          minimumFractionDigits: 2,
                        })}
                      </p>
                    </div>

                    <div className="rounded-lg bg-purple-50 p-4">
                      <p className="text-sm text-gray-600">Loyalty Points</p>
                      <p className="text-2xl font-bold text-purple-600">
                        {selectedCustomer.customerProfile.loyaltyPoints}
                      </p>
                    </div>
                  </div>

                  {selectedCustomer.customerProfile.companyName && (
                    <div className="mt-4">
                      <label className="block text-sm font-medium text-gray-700">
                        Company
                      </label>
                      <p className="mt-1 text-gray-900">
                        {selectedCustomer.customerProfile.companyName}
                      </p>
                    </div>
                  )}
                </div>
              )}

              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-50"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
