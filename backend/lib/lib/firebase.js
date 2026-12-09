"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.adminDb = exports.adminAuth = exports.adminApp = void 0;
const app_1 = require("firebase-admin/app");
const auth_1 = require("firebase-admin/auth");
const firestore_1 = require("firebase-admin/firestore");
function getAdminApp() {
    if ((0, app_1.getApps)().length > 0)
        return (0, app_1.getApps)()[0];
    const encodedKey = process.env.FIREBASE_SERVICE_ACCOUNT_KEY_BASE64;
    if (!encodedKey) {
        throw new Error('FIREBASE_SERVICE_ACCOUNT_KEY_BASE64 is not set');
    }
    return (0, app_1.initializeApp)({
        credential: (0, app_1.cert)(JSON.parse(Buffer.from(encodedKey, 'base64').toString('utf8'))),
        projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    });
}
exports.adminApp = getAdminApp();
exports.adminAuth = (0, auth_1.getAuth)(exports.adminApp);
exports.adminDb = (0, firestore_1.getFirestore)(exports.adminApp);
//# sourceMappingURL=firebase.js.map