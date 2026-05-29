import "dotenv/config";
import { prisma } from "../../src/app/shared/prisma";
import bcrypt from "bcryptjs";

async function main() {
  console.log("🌱 Starting database seed...");

  // Create super admin
  const existing = await prisma.adminUser.findUnique({
    where: { email: "admin@gadgetbd.com" },
  });

  if (!existing) {
    const passwordHash = await bcrypt.hash("Admin@1234", 12);
    await prisma.adminUser.create({
      data: {
        email: "admin@gadgetbd.com",
        passwordHash,
        name: "Super Admin",
        role: "super_admin",
        isActive: true,
      },
    });
    console.log("✅ Super admin created: admin@gadgetbd.com / Admin@1234");
  } else {
    console.log("ℹ️  Super admin already exists — skipping.");
  }

  // Seed default settings
  const defaultSettings = [
    { key: "store.codEnabled", value: true },
    { key: "store.courierAutoAssign", value: false },
    { key: "store.defaultCourier", value: "steadfast" },
    { key: "store.shippingChargeInsideDhaka", value: 60 },
    { key: "store.shippingChargeOutsideDhaka", value: 120 },
    { key: "notification.orderConfirmationSms", value: true },
    { key: "notification.orderConfirmationEmail", value: false },
    { key: "notification.orderStatusUpdateSms", value: true },
  ];

  for (const setting of defaultSettings) {
    await prisma.setting.upsert({
      where: { key: setting.key },
      update: {},
      create: { key: setting.key, value: setting.value },
    });
  }
  console.log(`✅ Seeded ${defaultSettings.length} default settings`);

  console.log("🌱 Seed complete");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
