'use server';

import { redirect } from 'next/navigation';
import prisma from '@/lib/prisma';
import { ProductCategory, UserRole } from '@prisma/client';
import { Decimal } from '@prisma/client/runtime/library';

// Franchise Applications Actions
export async function getApplications(filters?: {
  status?: string;
  search?: string;
  page?: number;
  limit?: number;
}) {
  try {
    const page = filters?.page || 1;
    const limit = filters?.limit || 10;
    const skip = (page - 1) * limit;

    const where: any = {};
    if (filters?.status) where.status = filters.status;
    if (filters?.search) {
      where.user = {
        OR: [
          { fullName: { contains: filters.search, mode: 'insensitive' } },
          { email: { contains: filters.search, mode: 'insensitive' } },
        ],
      };
    }

    const [applications, total] = await Promise.all([
      prisma.franchiseApplication.findMany({
        where,
        include: { user: true },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.franchiseApplication.count({ where }),
    ]);

    return {
      data: applications,
      pagination: {
        total,
        pages: Math.ceil(total / limit),
        currentPage: page,
      },
    };
  } catch (error) {
    console.error('Error fetching applications:', error);
    throw error;
  }
}

export async function updateApplicationStatus(
  applicationId: string,
  status: string
) {
  try {
    const application = await prisma.franchiseApplication.update({
      where: { id: applicationId },
      data: { status: status as any },
      include: { user: true },
    });

    return { success: true, data: application };
  } catch (error) {
    console.error('Error updating application:', error);
    throw error;
  }
}

// Products Actions
export async function getProducts(filters?: {
  category?: string;
  search?: string;
  page?: number;
  limit?: number;
}) {
  try {
    const page = filters?.page || 1;
    const limit = filters?.limit || 10;
    const skip = (page - 1) * limit;

    const where: any = {};
    if (filters?.category) where.category = filters.category;
    if (filters?.search) {
      where.OR = [
        { name: { contains: filters.search, mode: 'insensitive' } },
        { description: { contains: filters.search, mode: 'insensitive' } },
      ];
    }

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.product.count({ where }),
    ]);

    return {
      data: products,
      pagination: {
        total,
        pages: Math.ceil(total / limit),
        currentPage: page,
      },
    };
  } catch (error) {
    console.error('Error fetching products:', error);
    throw error;
  }
}

export async function createProduct(data: {
  name: string;
  description: string;
  category: string;
  price: number;
  imageUrl?: string;
  sku: string;
  stock?: number;
}) {
  try {
    const product = await prisma.product.create({
      data: {
        ...data,
        category: data.category as ProductCategory,
        price: new Decimal(data.price),
      },
    });

    return { success: true, data: product };
  } catch (error) {
    console.error('Error creating product:', error);
    throw error;
  }
}

export async function updateProduct(
  productId: string,
  data: Partial<{
    name: string;
    description: string;
    category: string;
    price: number;
    imageUrl: string;
    isAvailable: boolean;
    stock: number;
  }>
) {
  try {
   const updateData: any = { ...data };

if (data.price !== undefined) {
  updateData.price = new Decimal(data.price);
}

if (data.category) {
  updateData.category = data.category as ProductCategory;
}

    const product = await prisma.product.update({
      where: { id: productId },
      data: updateData,
    });

    return { success: true, data: product };
  } catch (error) {
    console.error('Error updating product:', error);
    throw error;
  }
}

export async function deleteProduct(productId: string) {
  try {
    await prisma.product.delete({
      where: { id: productId },
    });

    return { success: true };
  } catch (error) {
    console.error('Error deleting product:', error);
    throw error;
  }
}

// Orders Actions
export async function getOrders(filters?: {
  status?: string;
  search?: string;
  page?: number;
  limit?: number;
}) {
  try {
    const page = filters?.page || 1;
    const limit = filters?.limit || 10;
    const skip = (page - 1) * limit;

    const where: any = {};
    if (filters?.status) where.status = filters.status;
    if (filters?.search) {
      where.OR = [
        { orderNumber: { contains: filters.search, mode: 'insensitive' } },
        { user: { email: { contains: filters.search, mode: 'insensitive' } } },
      ];
    }

    const [orders, total] = await Promise.all([
      prisma.order.findMany({
        where,
        include: {
          user: { select: { id: true, fullName: true, email: true } },
          items: { include: { product: true } },
        },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.order.count({ where }),
    ]);

    return {
      data: orders,
      pagination: {
        total,
        pages: Math.ceil(total / limit),
        currentPage: page,
      },
    };
  } catch (error) {
    console.error('Error fetching orders:', error);
    throw error;
  }
}

export async function updateOrderStatus(orderId: string, status: string) {
  try {
    const order = await prisma.order.update({
      where: { id: orderId },
      data: { status: status as any },
      include: { user: true, items: { include: { product: true } } },
    });

    return { success: true, data: order };
  } catch (error) {
    console.error('Error updating order:', error);
    throw error;
  }
}

// Customers Actions
export async function getCustomers(filters?: {
  search?: string;
  page?: number;
  limit?: number;
}) {
  try {
    const page = filters?.page || 1;
    const limit = filters?.limit || 10;
    const skip = (page - 1) * limit;

    const where: any = { role: 'CUSTOMER' };
    if (filters?.search) {
      where.OR = [
        { fullName: { contains: filters.search, mode: 'insensitive' } },
        { email: { contains: filters.search, mode: 'insensitive' } },
      ];
    }

    const [customers, total] = await Promise.all([
      prisma.user.findMany({
        where,
        include: { customerProfile: true },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.user.count({ where }),
    ]);

    return {
      data: customers,
      pagination: {
        total,
        pages: Math.ceil(total / limit),
        currentPage: page,
      },
    };
  } catch (error) {
    console.error('Error fetching customers:', error);
    throw error;
  }
}

// Payments Actions
export async function getPayments(filters?: {
  status?: string;
  search?: string;
  page?: number;
  limit?: number;
}) {
  try {
    const page = filters?.page || 1;
    const limit = filters?.limit || 10;
    const skip = (page - 1) * limit;

    const where: any = {};
    if (filters?.status) where.status = filters.status;

    const [payments, total] = await Promise.all([
      prisma.payment.findMany({
        where,
        include: {
          application: { select: { id: true, user: { select: { fullName: true, email: true } } } },
          order: { select: { id: true, orderNumber: true, user: { select: { fullName: true, email: true } } } },
        },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.payment.count({ where }),
    ]);

    return {
      data: payments,
      pagination: {
        total,
        pages: Math.ceil(total / limit),
        currentPage: page,
      },
    };
  } catch (error) {
    console.error('Error fetching payments:', error);
    throw error;
  }
}

// Franchise Partners Actions
export async function getFranchisePartners(filters?: {
  search?: string;
  city?: string;
  page?: number;
  limit?: number;
}) {
  try {
    const page = filters?.page || 1;
    const limit = filters?.limit || 10;
    const skip = (page - 1) * limit;

    const where: any = {};
    if (filters?.city) where.city = filters.city;
    if (filters?.search) {
      where.OR = [
        { ownerName: { contains: filters.search, mode: 'insensitive' } },
        { email: { contains: filters.search, mode: 'insensitive' } },
        { branchLocation: { contains: filters.search, mode: 'insensitive' } },
      ];
    }

    const [partners, total] = await Promise.all([
      prisma.franchisePartner.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.franchisePartner.count({ where }),
    ]);

    return {
      data: partners,
      pagination: {
        total,
        pages: Math.ceil(total / limit),
        currentPage: page,
      },
    };
  } catch (error) {
    console.error('Error fetching franchise partners:', error);
    throw error;
  }
}

export async function createFranchisePartner(data: {
  ownerName: string;
  email: string;
  mobile: string;
  branchLocation: string;
  city: string;
  state: string;
  zipCode?: string;
}) {
  try {
    const partner = await prisma.franchisePartner.create({
      data,
    });

    return { success: true, data: partner };
  } catch (error) {
    console.error('Error creating franchise partner:', error);
    throw error;
  }
}

// Content Management Actions
export async function getContentBlocks() {
  try {
    const blocks = await prisma.contentBlock.findMany({
      orderBy: { order: 'asc' },
    });

    return { success: true, data: blocks };
  } catch (error) {
    console.error('Error fetching content blocks:', error);
    throw error;
  }
}

export async function updateContentBlock(
  blockId: string,
  data: {
    title?: string;
    content?: string;
    imageUrl?: string;
    isPublished?: boolean;
  }
) {
  try {
    const block = await prisma.contentBlock.update({
      where: { id: blockId },
      data,
    });

    return { success: true, data: block };
  } catch (error) {
    console.error('Error updating content block:', error);
    throw error;
  }
}

// Settings Actions
export async function getSettings() {
  try {
    let settings = await prisma.siteSettings.findFirst();

    if (!settings) {
      settings = await prisma.siteSettings.create({
        data: {
          contactEmail: 'info@decemberdelights.com',
          contactPhone: '+91-1234567890',
        },
      });
    }

    return { success: true, data: settings };
  } catch (error) {
    console.error('Error fetching settings:', error);
    throw error;
  }
}

export async function updateSettings(data: {
  siteName?: string;
  contactEmail?: string;
  contactPhone?: string;
  logoUrl?: string;
  siteUrl?: string;
  maintenanceMode?: boolean;
}) {
  try {
    const settings = await prisma.siteSettings.update({
      where: { id: (await getSettings()).data?.id || '' },
      data,
    });

    return { success: true, data: settings };
  } catch (error) {
    console.error('Error updating settings:', error);
    throw error;
  }
}

// User Management Actions
export async function getAdminUsers(filters?: {
  search?: string;
  role?: string;
  page?: number;
  limit?: number;
}) {
  try {
    const page = filters?.page || 1;
    const limit = filters?.limit || 10;
    const skip = (page - 1) * limit;

    const where: any = {
      role: { in: ['ADMIN', 'SUPER_ADMIN', 'FRANCHISE_MANAGER', 'SALES_MANAGER'] },
    };
    if (filters?.role) where.role = filters.role;
    if (filters?.search) {
      where.OR = [
        { fullName: { contains: filters.search, mode: 'insensitive' } },
        { email: { contains: filters.search, mode: 'insensitive' } },
      ];
    }

    const [users, total] = await Promise.all([
      prisma.user.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.user.count({ where }),
    ]);

    return {
      data: users,
      pagination: {
        total,
        pages: Math.ceil(total / limit),
        currentPage: page,
      },
    };
  } catch (error) {
    console.error('Error fetching admin users:', error);
    throw error;
  }
}

export async function updateAdminUser(
  userId: string,
  data: { role?: string; isActive?: boolean }
) {
  try {
    const updateData: any = { ...data };

    if (data.role) {
      updateData.role = data.role as UserRole;
    }

    const user = await prisma.user.update({
      where: { id: userId },
      data: updateData,
    });

    return { success: true, data: user };
  } catch (error) {
    console.error('Error updating admin user:', error);
    throw error;
  }
}


