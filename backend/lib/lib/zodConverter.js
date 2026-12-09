"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createZodConverter = createZodConverter;
/**
 * Creates a typed Firestore data converter backed by a Zod schema.
 *
 * Supports lazy migration: if the stored _schemaVersion is behind currentVersion,
 * the migrate function is called before schema validation.
 *
 * Example:
 *   const userSchema = z.object({ uid: z.string(), email: z.string(), _schemaVersion: z.literal(1) })
 *   const userConverter = createZodConverter(userSchema, 1)
 *   const userRef = adminDb.collection('users').doc(uid).withConverter(userConverter)
 */
function createZodConverter(schema, currentVersion, migrate) {
    return {
        toFirestore(data) {
            return data;
        },
        fromFirestore(snapshot) {
            const raw = snapshot.data();
            const storedVersion = typeof raw['_schemaVersion'] === 'number' ? raw['_schemaVersion'] : 0;
            const migrated = storedVersion < currentVersion && migrate ? migrate(raw, storedVersion) : raw;
            const result = schema.safeParse(migrated);
            if (!result.success) {
                throw new Error(`Firestore schema validation failed at ${snapshot.ref.path}: ${result.error.message}`);
            }
            return result.data;
        },
    };
}
//# sourceMappingURL=zodConverter.js.map