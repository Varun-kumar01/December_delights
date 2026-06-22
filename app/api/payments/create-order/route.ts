import { NextRequest, NextResponse } from "next/server";
import Razorpay from "razorpay";
import prisma from "@/lib/prisma";

// Initialize Razorpay instance
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || "",
  key_secret: process.env.RAZORPAY_KEY_SECRET || "",
});

const APPLICATION_FEE = 1000000; // ₹10,000 in paise

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { applicationId, userId } = body;

    if (!applicationId || !userId) {
      return NextResponse.json(
        { error: "Application ID and User ID are required" },
        { status: 400 }
      );
    }

    // Verify application exists and get user details
    const application = await prisma.franchiseApplication.findUnique({
      where: { id: applicationId },
      include: { user: true },
    });

    if (!application) {
      return NextResponse.json(
        { error: "Application not found" },
        { status: 404 }
      );
    }

    // Check if payment already exists for this application
    const existingPayment = await prisma.payment.findFirst({
      where: {
        applicationId,
        status: "SUCCESS",
      },
    });

    if (existingPayment) {
      return NextResponse.json(
        { error: "Payment already completed for this application" },
        { status: 400 }
      );
    }

    // Create Razorpay order
    const options = {
      amount: APPLICATION_FEE,
      currency: "INR",
      receipt: `app_${applicationId.slice(0, 8)}`,
      description: "December Delights Franchise Application Fee",
      customer_notify: 1,
      notes: {
        applicationId,
        userId,
        fullName: application.user.fullName,
        mobile: application.user.mobile,
        email: application.user.email,
      },
    };

    const order = await razorpay.orders.create(options);

    // Store payment record in database
    const payment = await prisma.payment.create({
      data: {
        applicationId,
        amount: APPLICATION_FEE / 100,
        currency: "INR",
        status: "PENDING",
        provider: "RAZORPAY",
        providerOrderId: order.id,
        gatewayResponse: order as any,
      },
    });

    // Update application status
    await prisma.franchiseApplication.update({
      where: { id: applicationId },
      data: { status: "PAYMENT_PENDING" },
    });

    return NextResponse.json({
      success: true,
      order: {
        id: order.id,
        amount: order.amount,
        currency: order.currency,
        amount_paid: order.amount_paid,
        amount_due: order.amount_due,
        status: order.status,
      },
      payment: {
        id: payment.id,
        applicationId: payment.applicationId,
      },
    });
  } catch (error) {
    console.error("Create order error:", error);
    return NextResponse.json(
      { error: "Failed to create payment order" },
      { status: 500 }
    );
  }
}
