"use server";
import { UserRole } from "@prisma/client";
import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import { clearSessionCookie, setSessionCookie } from "@/lib/auth";
import { loginSchema, registerSchema } from "@/lib/validations";

export type AuthActionState = {
  message?: string;
  errors?: Record<string, string[] | undefined>;
};

export async function loginAction(_state: AuthActionState, formData: FormData): Promise<AuthActionState> {
  const validatedFields = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!validatedFields.success) {
    return { errors: validatedFields.error.flatten().fieldErrors };
  }

  const { email, password } = validatedFields.data;
  const user = await prisma.user.findUnique({
    where: { email },
    select: { id: true, role: true, passwordHash: true },
  });

  if (!user?.passwordHash) {
    return { message: "Invalid email or password." };
  }

  const passwordMatches = await bcrypt.compare(password, user.passwordHash);
  if (!passwordMatches) {
    return { message: "Invalid email or password." };
  }

await setSessionCookie(user);

if (
  user.role === "ADMIN" ||
  user.role === "SUPER_ADMIN" ||
  user.role === "FRANCHISE_MANAGER" ||
  user.role === "SALES_MANAGER"
) {
  redirect("/admin");
}

redirect("/portal");
}

export async function registerAction(_state: AuthActionState, formData: FormData): Promise<AuthActionState> {
  const validatedFields = registerSchema.safeParse({
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    mobile: formData.get("mobile"),
    password: formData.get("password"),
  });

  if (!validatedFields.success) {
    return { errors: validatedFields.error.flatten().fieldErrors };
  }

  const { fullName, email, mobile, password } = validatedFields.data;
  const passwordHash = await bcrypt.hash(password, 12);

  try {
    const user = await prisma.user.create({
      data: {
        fullName,
        email,
        mobile,
        passwordHash,
        role: UserRole.APPLICANT,
      },
      select: { id: true, role: true },
    });

    await setSessionCookie(user);
  } catch (error) {
    // Check for unique constraint violation (P2002)
    if (error instanceof Error && error.message.includes("Unique constraint")) {
      return { message: "An account with this email or mobile already exists." };
    }

    return { message: "Unable to create your account right now." };
  }

  redirect("/portal");
}

export async function logoutAction() {
  await clearSessionCookie();
  redirect("/login");
}
