'use client';

import React, { useState, useEffect } from 'react';
import { AdminTableHeader, DataTable } from '@/components/admin/data-table';
import { getFranchisePartners, createFranchisePartner } from '@/app/actions/admin';
import { LoadingSpinner, EmptyState } from '@/components/admin/dashboard-card';
import { Search, Plus } from 'lucide-react';

interface FranchisePartner {
  id: string;
  ownerName: string;
  email: string;
  mobile: string;
  branchLocation: string;
  city: string;
  state: string;
  monthlySales: number;
  revenue: number;
  isActive: boolean;
}

export default function FranchisesPage() {
  const [partners, setPartners] = useState<FranchisePartner[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCity, setFilterCity] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    ownerName: '',
    email: '',
    mobile: '',
    branchLocation: '',
    city: '',
    state: '',
    zipCode: '',
  });

  useEffect(() => {
    loadPartners();
  }, [searchTerm, filterCity]);

  const loadPartners = async () => {
    setIsLoading(true);
    try {
      const result = await getFranchisePartners({
        search: searchTerm,
        city: filterCity,
      });
      setPartners(result.data);
    } catch (error) {
      console.error('Error loading franchise partners:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createFranchisePartner(formData);
      setFormData({
        ownerName: '',
        email: '',
        mobile: '',
        branchLocation: '',
        city: '',
        state: '',
        zipCode: '',
      });
      setShowForm(false);
      await loadPartners();
    } catch (error) {
      console.error('Error creating franchise partner:', error);
    }
  };

  if (isLoading && partners.length === 0) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <AdminTableHeader
        title="Franchise Partners"
        description="Manage franchise locations and partner information"
        action={
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
          >
            <Plus size={20} />
            Add Partner
          </button>
        }
      />

      {/* Add Partner Form */}
      {showForm && (
        <div className="rounded-lg border border-gray-200 bg-white p-6">
          <h3 className="mb-4 text-lg font-semibold text-gray-900">
            Add New Franchise Partner
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Owner Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.ownerName}
                  onChange={(e) =>
                    setFormData({ ...formData, ownerName: e.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Mobile
                </label>
                <input
                  type="tel"
                  required
                  value={formData.mobile}
                  onChange={(e) =>
                    setFormData({ ...formData, mobile: e.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Branch Location
                </label>
                <input
                  type="text"
                  required
                  value={formData.branchLocation}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      branchLocation: e.target.value,
                    })
                  }
                  className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  City
                </label>
                <input
                  type="text"
                  required
                  value={formData.city}
                  onChange={(e) =>
                    setFormData({ ...formData, city: e.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  State
                </label>
                <input
                  type="text"
                  required
                  value={formData.state}
                  onChange={(e) =>
                    setFormData({ ...formData, state: e.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
              >
                Add Partner
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded-lg border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Search and Filter */}
      <div className="flex flex-col gap-4 rounded-lg border border-gray-200 bg-white p-4 md:flex-row md:items-center">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by owner name or location..."
              className="w-full rounded-lg border border-gray-300 bg-white py-2 pl-10 pr-4 text-sm focus:border-blue-500 focus:outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <input
          type="text"
          placeholder="Filter by city..."
          className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm focus:border-blue-500 focus:outline-none"
          value={filterCity}
          onChange={(e) => setFilterCity(e.target.value)}
        />
      </div>

      {/* Partners Table */}
      {partners.length === 0 ? (
        <div className="rounded-lg border border-gray-200 bg-white">
          <EmptyState
            title="No franchise partners found"
            description="Add your first franchise partner"
          />
        </div>
      ) : (
        <div className="rounded-lg border border-gray-200 bg-white">
          <DataTable<FranchisePartner>
            columns={[
              {
                header: 'Owner Name',
                accessor: 'ownerName',
              },
              {
                header: 'Branch Location',
                accessor: 'branchLocation',
              },
              {
                header: 'City',
                accessor: 'city',
              },
              {
                header: 'State',
                accessor: 'state',
              },
              {
                header: 'Email',
                accessor: 'email',
              },
              {
                header: 'Monthly Sales',
                accessor: (row) =>
                  `₹${Number(row.monthlySales).toLocaleString('en-IN', {
                    minimumFractionDigits: 2,
                  })}`,
              },
              {
                header: 'Revenue',
                accessor: (row) =>
                  `₹${Number(row.revenue).toLocaleString('en-IN', {
                    minimumFractionDigits: 2,
                  })}`,
              },
              {
                header: 'Status',
                accessor: (row) => (
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-sm font-semibold ${
                      row.isActive
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {row.isActive ? 'Active' : 'Inactive'}
                  </span>
                ),
              },
            ]}
            data={partners}
          />
        </div>
      )}
    </div>
  );
}
