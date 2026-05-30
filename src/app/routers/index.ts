// =============================================================
// src/app/routers/index.ts — Main route registry
// Part 2: adds /health route
// =============================================================

import { Router } from "express";
import { AuthRouter } from "../modules/auth/auth.routes";
import { UserRouter } from "../modules/user/user.routes";
import { ProductRouter } from "../modules/product/product.routes";
import { CategoryRouter } from "../modules/category/category.routes";
import { CartRouter } from "../modules/cart/cart.routes";
import { OrderRouter } from "../modules/order/order.routes";
import { PaymentRouter } from "../modules/payment/payment.routes";
import { CourierRouter } from "../modules/courier/courier.routes";
import { CouponRouter } from "../modules/coupon/coupon.routes";
import { FlashSaleRouter } from "../modules/flashSale/flashSale.routes";
import { ReviewRouter } from "../modules/review/review.routes";
import { WishlistRouter } from "../modules/wishlist/wishlist.routes";
import { ZoneRouter } from "../modules/zone/zone.routes";
import { AdminUserRouter } from "../modules/adminUser/adminUser.routes";
import { AuditLogRouter } from "../modules/auditLog/auditLog.routes";
import { SettingRouter } from "../modules/setting/setting.routes";
import { HealthRouter } from "../modules/health/health.routes";

const router = Router();

const moduleRouters = [
  // Health — no auth required, used by deployment smoke tests
  { path: "/health", route: HealthRouter },

  // Public storefront
  { path: "/auth", route: AuthRouter },
  { path: "/products", route: ProductRouter },
  { path: "/categories", route: CategoryRouter },
  { path: "/cart", route: CartRouter },
  { path: "/orders", route: OrderRouter },
  { path: "/payments", route: PaymentRouter },
  { path: "/courier", route: CourierRouter },
  { path: "/coupons", route: CouponRouter },
  { path: "/flash-sale", route: FlashSaleRouter },
  { path: "/zones", route: ZoneRouter },

  // Authenticated user
  { path: "/user", route: UserRouter },
  { path: "/reviews", route: ReviewRouter },
  { path: "/wishlist", route: WishlistRouter },

  // Admin
  { path: "/admin/users", route: AdminUserRouter },
  { path: "/admin/audit-logs", route: AuditLogRouter },
  { path: "/admin/settings", route: SettingRouter },
];

moduleRouters.forEach((route) => router.use(route.path, route.route));

export default router;
