"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.api = void 0;
const https_1 = require("firebase-functions/v2/https");
const app_1 = require("./app");
const app = (0, app_1.createApp)();
/**
 * Main API Cloud Function — Express fat-lambda pattern.
 * All routes are handled by the Express app.
 *
 * Deployed URL: https://{region}-{project}.cloudfunctions.net/api
 */
exports.api = (0, https_1.onRequest)({
    region: 'australia-southeast1',
    maxInstances: 10,
    memory: '256MiB',
    timeoutSeconds: 60,
}, app);
//# sourceMappingURL=index.js.map