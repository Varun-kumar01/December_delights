import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import fs from "node:fs";
import path from "node:path";

function loadEnvFile() {
  const envPath = path.join(process.cwd(), ".env");
  if (!fs.existsSync(envPath)) return;

  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    const index = trimmed.indexOf("=");
    if (index === -1) continue;

    const key = trimmed.slice(0, index);
    const value = trimmed.slice(index + 1).replace(/^"|"$/g, "");
    process.env[key] ??= value;
  }
}

loadEnvFile();

const fullName = process.env.ADMIN_FULL_NAME ?? "December Delights Admin";
const email = process.env.ADMIN_EMAIL;
const mobile = process.env.ADMIN_MOBILE;
const password = process.env.ADMIN_PASSWORD;

if (!email || !mobile || !password) {
  console.error("Set ADMIN_EMAIL, ADMIN_MOBILE, and ADMIN_PASSWORD before running this script.");
  process.exit(1);
}

if (password.length < 8) {
  console.error("ADMIN_PASSWORD must be at least 8 characters.");
  process.exit(1);
}

const prisma = new PrismaClient();
const passwordHash = await bcrypt.hash(password, 12);

await prisma.user.upsert({
  where: { email },
  update: {
    fullName,
    mobile,
    passwordHash,
    role: "ADMIN",
  },
  create: {
    fullName,
    email,
    mobile,
    passwordHash,
    role: "ADMIN",
  },
});

await prisma.$disconnect();

console.log(`Admin account ready: ${email}`);
