"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const prisma_1 = require("../../src/app/shared/prisma");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
function main() {
    return __awaiter(this, void 0, void 0, function* () {
        console.log("🌱 Starting database seed...");
        // Create super admin
        const existing = yield prisma_1.prisma.adminUser.findUnique({
            where: { email: "admin@gadgetbd.com" },
        });
        if (!existing) {
            const passwordHash = yield bcryptjs_1.default.hash("Admin@1234", 12);
            yield prisma_1.prisma.adminUser.create({
                data: {
                    email: "admin@gadgetbd.com",
                    passwordHash,
                    name: "Super Admin",
                    role: "super_admin",
                    isActive: true,
                },
            });
            console.log("✅ Super admin created: admin@gadgetbd.com / Admin@1234");
        }
        else {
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
            yield prisma_1.prisma.setting.upsert({
                where: { key: setting.key },
                update: {},
                create: { key: setting.key, value: setting.value },
            });
        }
        console.log(`✅ Seeded ${defaultSettings.length} default settings`);
        console.log("🌱 Seed complete");
    });
}
main()
    .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
})
    .finally(() => __awaiter(void 0, void 0, void 0, function* () {
    yield prisma_1.prisma.$disconnect();
}));
