"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = errorHandler;
const errors_1 = require("../lib/errors");
/**
 * Global Express error handler must be registered last in app.ts.
 * Renders every error as RFC 9457 Problem Details: { type, title, status, detail }
 *
 * HttpError     -> rendered as-is
 * Anything else ->  500 with a generic message (internals are never exposed to the client)
 */
function errorHandler(err, _req, res, _next) {
    const httpError = err instanceof errors_1.HttpError ? err : errors_1.HttpError.internal();
    if (httpError.status >= 500) {
        console.error(`[${httpError.status}]`, err.message, err.stack);
    }
    res.status(httpError.status).json({
        type: httpError.type,
        title: httpError.title,
        status: httpError.status,
        detail: httpError.detail,
    });
}
//# sourceMappingURL=errorHandler.js.map