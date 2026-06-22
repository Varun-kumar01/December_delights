'use client';

import React, { useState, useEffect } from 'react';
import { AdminTableHeader, DataTable } from '@/components/admin/data-table';
import { getAdminUsers, updateAdminUser } from '@/app/actions/admin';
import { LoadingSpinner, EmptyState } from '@/components/admin/dashboard-card';
import { Search, Edit2, Shield, Lock } from 'lucide-react';

interface AdminUser {
  id: string;
  fullName: string;
  email: string;
  mobile: string;
  role: string;
  isActive: boolean;
  createdAt: Date;
}

const roles = ['SUPER_ADMIN', 'ADMIN', 'FRANCHISE_MANAGER', 'SALES_MANAGER'];

const roleDescriptions: Record<string, string> = {
  SUPER_ADMIN: 'Full access to all admin features including user management',
  ADMIN: 'Access to most admin features',
  FRANCHISE_MANAGER: 'Manage franchise operations and partners',
  SALES_MANAGER: 'Manage orders, customers, and products',
};

export default function UsersPage() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('');
  const [editingUser, setEditingUser] = useState<AdminUser | null>(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    loadUsers();
  }, [searchTerm, filterRole]);

  const loadUsers = async () => {
    setIsLoading(true);
    try {
      const result = await getAdminUsers({
        search: searchTerm,
        role: filterRole,
      });
      setUsers(result.data);
    } catch (error) {
      console.error('Error loading admin users:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (user: AdminUser) => {
    setEditingUser(user);
    setShowModal(true);
  };

  const handleUpdateRole = async (userId: string, newRole: string) => {
    try {
      await updateAdminUser(userId, { role: newRole });
      await loadUsers();
      setShowModal(false);
      setEditingUser(null);
    } catch (error) {
      console.error('Error updating user:', error);
    }
  };

  const handleToggleActive = async (userId: string, isActive: boolean) => {
    try {
      await updateAdminUser(userId, { isActive: !isActive });
      await loadUsers();
      setShowModal(false);
      setEditingUser(null);
    } catch (error) {
      console.error('Error toggling user status:', error);
    }
  };

  if (isLoading && users.length === 0) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <AdminTableHeader
        title="User Management"
        description="Manage admin users and permissions"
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

        <select
          className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm focus:border-blue-500 focus:outline-none"
          value={filterRole}
          onChange={(e) => setFilterRole(e.target.value)}
        >
          <option value="">All Roles</option>
          {roles.map((role) => (
            <option key={role} value={role}>
              {role.replace(/_/g, ' ')}
            </option>
          ))}
        </select>
      </div>

      {/* Users Table */}
      {users.length === 0 ? (
        <div className="rounded-lg border border-gray-200 bg-white">
          <EmptyState
            title="No admin users found"
            description="No admin users match your filters"
          />
        </div>
      ) : (
        <div className="rounded-lg border border-gray-200 bg-white">
          <DataTable<AdminUser>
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
                header: 'Role',
                accessor: (row) => (
                  <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-800">
                    {row.role.replace(/_/g, ' ')}
                  </span>
                ),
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
              {
                header: 'Joined',
                accessor: (row) =>
                  new Date(row.createdAt).toLocaleDateString(),
              },
            ]}
            data={users}
            actions={(user) => (
              <button
                onClick={() => handleEdit(user)}
                className="inline-flex items-center gap-1 rounded-lg bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700 hover:bg-blue-200"
              >
                <Edit2 size={16} />
                Manage
              </button>
            )}
          />
        </div>
      )}

      {/* Edit User Modal */}
      {showModal && editingUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="w-full max-w-2xl rounded-lg bg-white p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">
                Manage User: {editingUser.fullName}
              </h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>

            <div className="space-y-6">
              {/* User Info */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Full Name
                  </label>
                  <p className="mt-1 text-gray-900">{editingUser.fullName}</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Email
                  </label>
                  <p className="mt-1 text-gray-900">{editingUser.email}</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Phone
                  </label>
                  <p className="mt-1 text-gray-900">{editingUser.mobile}</p>
                </div>
              </div>

              {/* Role Management */}
              <div className="border-t pt-6">
                <h3 className="mb-4 text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <Shield size={20} />
                  Role & Permissions
                </h3>

                <div className="space-y-3">
                  {roles.map((role) => (
                    <label
                      key={role}
                      className="flex items-start gap-3 rounded-lg border border-gray-200 p-4 cursor-pointer hover:bg-gray-50"
                    >
                      <input
                        type="radio"
                        name="role"
                        checked={editingUser.role === role}
                        onChange={() => handleUpdateRole(editingUser.id, role)}
                        className="mt-1 h-4 w-4"
                      />
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">
                          {role.replace(/_/g, ' ')}
                        </p>
                        <p className="text-sm text-gray-600">
                          {roleDescriptions[role]}
                        </p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Status Management */}
              <div className="border-t pt-6">
                <h3 className="mb-4 text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <Lock size={20} />
                  Account Status
                </h3>

                <button
                  onClick={() =>
                    handleToggleActive(editingUser.id, editingUser.isActive)
                  }
                  className={`w-full rounded-lg px-4 py-2 font-medium text-white ${
                    editingUser.isActive
                      ? 'bg-red-600 hover:bg-red-700'
                      : 'bg-green-600 hover:bg-green-700'
                  }`}
                >
                  {editingUser.isActive ? 'Deactivate User' : 'Activate User'}
                </button>
              </div>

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
