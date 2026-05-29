// Re-export all rate limiters from middleware for convenient import in routes.
export { otpLimiter, apiLimiter, paymentLimiter } from "../../app/middlewares/rateLimiter.middleware";
