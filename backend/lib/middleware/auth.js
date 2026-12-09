"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyFirebaseToken = void 0;
exports.createAuthMiddleware = createAuthMiddleware;
const firebase_1 = require("../lib/firebase");
const errors_1 = require("../lib/errors");
const verifyFirebaseToken = async (token) => {
    const decoded = await firebase_1.adminAuth.verifyIdToken(token);
    return {
        uid: decoded.uid,
        email: decoded.email,
        claims: decoded,
    };
};
exports.verifyFirebaseToken = verifyFirebaseToken;
/**
 * Auth middleware — expects `Authorization: Bearer <Firebase ID token>`.
 * On success attaches the user: `const { user } = req as AuthenticatedRequest`.
 */
function createAuthMiddleware(verifyToken) {
    return async function authMiddleware(req, _res, next) {
        const authHeader = req.headers.authorization;
        if (!authHeader?.startsWith('Bearer ')) {
            next(errors_1.HttpError.unauthorized('Missing or invalid Authorization header'));
            return;
        }
        try {
            ;
            req.user = await verifyToken(authHeader.slice(7));
            next();
        }
        catch {
            next(errors_1.HttpError.unauthorized('Invalid or expired token'));
        }
    };
}
//# sourceMappingURL=auth.js.map