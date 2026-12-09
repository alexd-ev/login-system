import { type Express } from 'express';
import { type VerifyToken } from './middleware/auth';
interface AppOptions {
    verifyToken?: VerifyToken;
}
/**
 * Express app factory.
 *
 * verifyToken defaults to Firebase token verification (production).
 * Pass a mock in tests: createApp({ verifyToken: mockVerifyToken })
 */
export declare function createApp({ verifyToken }?: AppOptions): Express;
export {};
//# sourceMappingURL=app.d.ts.map