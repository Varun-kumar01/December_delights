// Admin utility functions

export const adminRoles = {
  SUPER_ADMIN: 'Super Admin',
  ADMIN: 'Admin',
  FRANCHISE_MANAGER: 'Franchise Manager',
  SALES_MANAGER: 'Sales Manager',
} as const;

export const applicationStatuses = {
  PENDING: 'Pending',
  UNDER_REVIEW: 'Under Review',
  APPROVED: 'Approved',
  REJECTED: 'Rejected',
} as const;

export const orderStatuses = {
  PENDING: 'Pending',
  PROCESSING: 'Processing',
  DELIVERED: 'Delivered',
  CANCELLED: 'Cancelled',
} as const;

export const paymentStatuses = {
  PENDING: 'Pending',
  SUCCESS: 'Success',
  FAILED: 'Failed',
  REFUNDED: 'Refunded',
} as const;

export const productCategories = {
  COFFEE: 'Coffee',
  EQUIPMENT: 'Equipment',
  ACCESSORIES: 'Accessories',
  FRANCHISE_KIT: 'Franchise Kit',
} as const;

/**
 * Format currency to Indian Rupees
 */
export function formatCurrency(amount: number | string | any): string {
  const num = typeof amount === 'number' ? amount : Number(amount);
  return `₹${num.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

/**
 * Format date to readable format
 */
export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

/**
 * Get status color for display
 */
export function getStatusColor(
  status: string,
  type: 'application' | 'order' | 'payment'
): string {
  const statusMap: Record<string, Record<string, string>> = {
    application: {
      PENDING: 'bg-yellow-100 text-yellow-800',
      UNDER_REVIEW: 'bg-blue-100 text-blue-800',
      APPROVED: 'bg-green-100 text-green-800',
      REJECTED: 'bg-red-100 text-red-800',
    },
    order: {
      PENDING: 'bg-yellow-100 text-yellow-800',
      PROCESSING: 'bg-blue-100 text-blue-800',
      DELIVERED: 'bg-green-100 text-green-800',
      CANCELLED: 'bg-red-100 text-red-800',
    },
    payment: {
      PENDING: 'bg-yellow-100 text-yellow-800',
      SUCCESS: 'bg-green-100 text-green-800',
      FAILED: 'bg-red-100 text-red-800',
      REFUNDED: 'bg-gray-100 text-gray-800',
    },
  };

  return statusMap[type]?.[status] || 'bg-gray-100 text-gray-800';
}

/**
 * Calculate percentage change
 */
export function calculatePercentageChange(
  current: number,
  previous: number
): number {
  if (previous === 0) return 100;
  return Math.round(((current - previous) / previous) * 100 * 10) / 10;
}

/**
 * Generate CSV from data
 */
export function generateCSV(
  data: any[],
  filename: string
): void {
  if (data.length === 0) return;

  const headers = Object.keys(data[0]);
  const csv = [
    headers.join(','),
    ...data.map((row) =>
      headers.map((header) => `"${row[header] || ''}"`).join(',')
    ),
  ].join('\n');

  const blob = new Blob([csv], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
}

/**
 * Check if user has admin role
 */
export function isAdminRole(role: string): boolean {
  return ['SUPER_ADMIN', 'ADMIN', 'FRANCHISE_MANAGER', 'SALES_MANAGER'].includes(
    role
  );
}

/**
 * Check if user has super admin role
 */
export function isSuperAdmin(role: string): boolean {
  return role === 'SUPER_ADMIN';
}
