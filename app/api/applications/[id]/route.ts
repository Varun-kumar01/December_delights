import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const application = await prisma.franchiseApplication.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            fullName: true,
            email: true,
            mobile: true,
            role: true,
          },
        },
        documents: true,
        payments: true,
      },
    });

    if (!application) {
      return NextResponse.json(
        { error: "Application not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(application);
  } catch (error) {
    console.error("Get application error:", error);
    return NextResponse.json(
      { error: "Failed to fetch application" },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { status, notes } = body;

    // Verify application exists
    const application = await prisma.franchiseApplication.findUnique({
      where: { id },
    });

    if (!application) {
      return NextResponse.json(
        { error: "Application not found" },
        { status: 404 }
      );
    }

    // Update application
    const updatedApplication = await prisma.franchiseApplication.update({
      where: { id },
      data: {
        status: status || application.status,
        notes: notes || application.notes,
        updatedAt: new Date(),
      },
      include: {
        user: true,
        documents: true,
        payments: true,
      },
    });

    // Create notification if status changed
    if (status && status !== application.status) {
      await prisma.notification.create({
        data: {
          userId: application.userId,
          type: status === "APPROVED" ? "ACTION_REQUIRED" : "STATUS_UPDATE",
          title: `Application ${status.toLowerCase()}`,
          message: `Your franchise application has been ${status.toLowerCase()}. ${notes ? "Note: " + notes : ""}`,
        },
      });
    }

    return NextResponse.json({
      success: true,
      application: updatedApplication,
    });
  } catch (error) {
    console.error("Update application error:", error);
    return NextResponse.json(
      { error: "Failed to update application" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const application = await prisma.franchiseApplication.findUnique({
      where: { id },
    });

    if (!application) {
      return NextResponse.json(
        { error: "Application not found" },
        { status: 404 }
      );
    }

    // Only allow deletion of draft applications
    if (application.status !== "DRAFT") {
      return NextResponse.json(
        { error: "Only draft applications can be deleted" },
        { status: 400 }
      );
    }

    await prisma.franchiseApplication.delete({
      where: { id },
    });

    return NextResponse.json({
      success: true,
      message: "Application deleted successfully",
    });
  } catch (error) {
    console.error("Delete application error:", error);
    return NextResponse.json(
      { error: "Failed to delete application" },
      { status: 500 }
    );
  }
}
