import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { franchiseApplicationSchema } from "@/lib/validations";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate request body
    const validatedData = franchiseApplicationSchema.safeParse(body);
    if (!validatedData.success) {
      return NextResponse.json(
        { error: "Invalid application data", details: validatedData.error.flatten() },
        { status: 400 }
      );
    }

    const { fullName, email, mobile, currentOccupation, city, state, tier, investmentCapacity, businessExperience, preferredLocation } = validatedData.data;

    // Check if user already exists
    let user = await prisma.user.findFirst({
      where: {
        OR: [{ email }, { mobile }],
      },
    });

    // Create user if doesn't exist
    if (!user) {
      user = await prisma.user.create({
        data: {
          fullName,
          email,
          mobile,
          role: "APPLICANT",
        },
      });
    }

    // Check if user already has an application
    const existingApp = await prisma.franchiseApplication.findFirst({
      where: { userId: user.id },
    });

    if (existingApp && existingApp.status !== "DRAFT") {
      return NextResponse.json(
        { error: "You already have an active application. Contact support to proceed." },
        { status: 400 }
      );
    }

    // Create or update application
    const application = existingApp
      ? await prisma.franchiseApplication.update({
          where: { id: existingApp.id },
          data: {
            currentOccupation,
            city,
            state,
            tier,
            investmentCapacity,
            businessExperience,
            preferredLocation,
            status: "DRAFT",
          },
        })
      : await prisma.franchiseApplication.create({
          data: {
            userId: user.id,
            currentOccupation,
            city,
            state,
            tier,
            investmentCapacity,
            businessExperience,
            preferredLocation,
            status: "DRAFT",
          },
        });

    return NextResponse.json(
      {
        success: true,
        application: {
          id: application.id,
          status: application.status,
          userId: user.id,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Application submission error:", error);
    return NextResponse.json(
      { error: "Failed to process application" },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const userId = searchParams.get("userId");
    const status = searchParams.get("status");
    const city = searchParams.get("city");
    const tier = searchParams.get("tier");
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");

    const where: Record<string, any> = {};
    if (userId) where.userId = userId;
    if (status) where.status = status;
    if (city) where.city = { contains: city, mode: "insensitive" };
    if (tier) where.tier = tier;

    const [applications, total] = await Promise.all([
      prisma.franchiseApplication.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        include: {
          user: {
            select: { id: true, fullName: true, email: true, mobile: true },
          },
          documents: true,
          payments: true,
        },
        orderBy: { createdAt: "desc" },
      }),
      prisma.franchiseApplication.count({ where }),
    ]);

    return NextResponse.json({
      applications,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Get applications error:", error);
    return NextResponse.json(
      { error: "Failed to fetch applications" },
      { status: 500 }
    );
  }
}
