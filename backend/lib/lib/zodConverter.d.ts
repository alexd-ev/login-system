import type { FirestoreDataConverter } from 'firebase-admin/firestore';
import type { ZodType } from 'zod';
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
export declare function createZodConverter<T extends {
    _schemaVersion: number;
}>(schema: ZodType<T>, currentVersion: number, migrate?: (data: Record<string, unknown>, fromVersion: number) => Record<string, unknown>): FirestoreDataConverter<T>;
//# sourceMappingURL=zodConverter.d.ts.map