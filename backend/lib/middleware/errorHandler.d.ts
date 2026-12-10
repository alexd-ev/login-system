import type { Request, Response, NextFunction } from 'express';
/**
 * Global Express error handler must be registered last in app.ts.
 * Renders every error as RFC 9457 Problem Details: { type, title, status, detail }
 *
 * HttpError     -> rendered as-is
 * Anything else ->  500 with a generic message (internals are never exposed to the client)
 */
export declare function errorHandler(err: Error, _req: Request, res: Response, _next: NextFunction): void;
//# sourceMappingURL=errorHandler.d.ts.map