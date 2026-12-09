/**
 * HttpError — the single error type for the API.
 *
 * Throw it (or pass it to next()) from any route handler; the errorHandler
 * middleware renders it as an RFC 9457 Problem Details response:
 *   { type, title, status, detail }
 *
 * Prefer the static helpers over the constructor:
 *   next(HttpError.notFound('Invoice', id))
 *   next(HttpError.badRequest('title is required'))
 */
export declare class HttpError extends Error {
    readonly status: number;
    readonly title: string;
    readonly detail: string;
    readonly type: string;
    constructor(status: number, title: string, detail: string, type?: string);
    static badRequest(detail: string): HttpError;
    static unauthorized(detail?: string): HttpError;
    static forbidden(detail?: string): HttpError;
    static notFound(resource: string, id?: string): HttpError;
    static conflict(detail: string): HttpError;
    static internal(detail?: string): HttpError;
}
//# sourceMappingURL=errors.d.ts.map