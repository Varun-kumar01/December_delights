import { NextRequest, NextResponse } from "next/server";
import { createHmac } from "crypto";
import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";

function verifyRazorpaySignature(
  orderId: string,
  paymentId: string,
  signature: string,
  secret: string
): boolean {
  const hmac = createHmac("sha256", secret);
  hmac.update(`${orderId}|${paymentId}`);
  const digest = hmac.digest("hex");
  return digest === signature;
}

function generateLoginId(mobile: string): string {
  // Format: DDEL-MOBILELAST6DIGITS-RANDOMCODE
  // e.g., DDEL-234567-A7K9M
  const mobileLast6 = mobile.slice(-6);
  const randomCode = Math.random().toString(36).substring(2, 7).toUpperCase();
  return `DDEL-${mobileLast6}-${randomCode}`;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json(
        { error: "Missing payment verification details" },
        { status: 400 }
      );
    }

    // Verify Razorpay signature
    const isValidSignature = verifyRazorpaySignature(
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      process.env.RAZORPAY_KEY_SECRET || ""
    );

    if (!isValidSignature) {
      return NextResponse.json(
        { error: "Invalid payment signature" },
        { status: 400 }
      );
    }

    // Find payment record
    const payment = await prisma.payment.findFirst({
      where: {
        providerOrderId: razorpay_order_id,
      },
      include: {
        application: {
          include: { user: true },
        },
      },
    });

    if (!payment) {
      return NextResponse.json(
        { error: "Payment record not found" },
        { status: 404 }
      );
    }

    // Update payment status
    const updatedPayment = await prisma.payment.update({
      where: { id: payment.id },
      data: {
        status: "SUCCESS",
        transactionId: razorpay_payment_id,
        paidAt: new Date(),
      },
    });

    // Generate login credentials for user
    const loginId = generateLoginId(payment.application.user.mobile);
    const tempPassword = Math.random().toString(36).substring(2, 12) + "!A1"; // Ensures uppercase, number, special char
    const passwordHash = await bcrypt.hash(tempPassword, 10);

    // Update user with login credentials
    const updatedUser = await prisma.user.update({
      where: { id: payment.application.user.id },
      data: {
        passwordHash,
      },
    });

    // Update application status to PENDING (waiting for review)
    const updatedApplication = await prisma.franchiseApplication.update({
      where: { id: payment.application.id },
      data: {
        status: "PENDING",
        submittedAt: new Date(),
      },
    });

    // Create notification
    await prisma.notification.create({
      data: {
        userId: payment.application.user.id,
        type: "STATUS_UPDATE",
        title: "Payment Successful",
        message: `Your application fee of ₹10,000 has been received. Your Login ID: ${loginId}. Check your SMS and email for credentials.`,
      },
    });

    return NextResponse.json({
      success: true,
      payment: updatedPayment,
      credentials: {
        loginId,
        tempPassword,
        mobile: payment.application.user.mobile,
        email: payment.application.user.email,
      },
      application: updatedApplication,
    });
  } catch (error) {
    console.error("Verify payment error:", error);
    return NextResponse.json(
      { error: "Failed to verify payment" },
      { status: 500 }
    );
  }
}
