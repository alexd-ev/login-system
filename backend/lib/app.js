"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createApp = createApp;
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
const auth_1 = require("./middleware/auth");
const errorHandler_1 = require("./middleware/errorHandler");
const health_1 = require("./routes/health");
const routes_1 = require("./routes");
/** Global rate limiter — 300 requests per 15 min per IP */
const globalLimiter = (0, express_rate_limit_1.default)({
    windowMs: 15 * 60 * 1000,
    max: 300,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        type: 'https://httpstatuses.io/429',
        title: 'Too Many Requests',
        status: 429,
        detail: 'Too many requests, please try again later',
    },
});
/**
 * Express app factory.
 *
 * verifyToken defaults to Firebase token verification (production).
 * Pass a mock in tests: createApp({ verifyToken: mockVerifyToken })
 */
function createApp({ verifyToken = auth_1.verifyFirebaseToken } = {}) {
    const app = (0, express_1.default)();
    const authMiddleware = (0, auth_1.createAuthMiddleware)(verifyToken);
    // Security headers (must be first)
    app.use((0, helmet_1.default)());
    // CORS — defaults to deny-all if CORS_ORIGIN is not set
    app.use((0, cors_1.default)({ origin: process.env.CORS_ORIGIN ?? false }));
    // Rate limiting — applied before any route logic
    app.use(globalLimiter);
    // Body parsers — 1mb limit to prevent memory exhaustion attacks
    app.use(express_1.default.json({ limit: '1mb' }));
    app.use(express_1.default.urlencoded({ extended: true, limit: '1mb' }));
    // Public routes (no auth)
    app.use('/api/health', health_1.healthRouter);
    // Protected routes — require a valid Firebase ID token
    app.use('/api', authMiddleware, routes_1.apiRouter);
    // 404 handler
    app.use((_req, res) => {
        res.status(404).json({
            type: 'https://httpstatuses.io/404',
            title: 'Not Found',
            status: 404,
            detail: 'The requested resource does not exist',
        });
    });
    // Global error handler (must be last)
    app.use(errorHandler_1.errorHandler);
    return app;
}
//# sourceMappingURL=app.js.map