import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request: Request) {
  try {
    // Get dashboard statistics
    const [
      totalRevenue,
      totalOrders,
      totalCustomers,
      totalApplications,
      approvedFranchises,
      pendingApplications,
    ] = await Promise.all([
      prisma.payment.aggregate({
        where: { status: 'SUCCESS' },
        _sum: { amount: true },
      }),
      prisma.order.count(),
      prisma.user.count({
        where: { role: 'CUSTOMER' },
      }),
      prisma.franchiseApplication.count(),
      prisma.franchiseApplication.count({
        where: { status: 'APPROVED' },
      }),
      prisma.franchiseApplication.count({
        where: { status: 'PENDING' },
      }),
    ]);

    return NextResponse.json({
      success: true,
      data: {
        totalRevenue: totalRevenue._sum.amount || 0,
        totalOrders,
        totalCustomers,
        totalApplications,
        approvedFranchises,
        pendingApplications,
      },
    });
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch statistics' },
      { status: 500 }
    );
  }
}
