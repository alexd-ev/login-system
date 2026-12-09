import type { Request, Response, NextFunction } from 'express';
/** The authenticated user attached to every request that passes the auth middleware. */
export interface AuthUser {
    uid: string;
    email: string | undefined;
    claims: Record<string, unknown>;
}
/**
 * Verifies a Firebase ID token and returns the user.
 * Injected into createApp() so tests can swap in a mock without touching Firebase.
 */
export type VerifyToken = (token: string) => Promise<AuthUser>;
export declare const verifyFirebaseToken: VerifyToken;
export interface AuthenticatedRequest extends Request {
    user: AuthUser;
}
/**
 * Auth middleware — expects `Authorization: Bearer <Firebase ID token>`.
 * On success attaches the user: `const { user } = req as AuthenticatedRequest`.
 */
export declare function createAuthMiddleware(verifyToken: VerifyToken): (req: Request, _res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=auth.d.ts.map