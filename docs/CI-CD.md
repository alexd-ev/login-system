# CI/CD
## Pipeline Overview
CI runs project linting, typechecking, frontend and backend testing as well as security audit all via `pnpm`. CD deploys just the firestore rules as Vercel handles frontend CD.

## GitHub Actions Secrets Required (for `deploy.yaml`)
Go to Environments repository settings. Create an environment named `production` and add these secrets:

| Secret | Description |
|--------|-------------|
| `FIREBASE_PROJECT_ID` | Firebase project ID (used as `--project` flag). GitHub Actions secrets are never exposed to a browser, so this one intentionally keeps the bare name instead of the `NEXT_PUBLIC_` prefix used in [`.env`](../.env)/Vercel. |
| `FIREBASE_SERVICE_ACCOUNT_KEY_BASE64` | Base64-encoded service account JSON |

## Service account permissions
The deploy job needs permissions to read the Service Usage API (the Firebase CLI checks that the Firestore API is
enabled before every deploy) and to compile/create Firestore rules releases.

The easiest way to do this is to Go to the [Google Cloud Console](https://console.cloud.google.com/iam-admin/iam), select the correct project. Then edit `firebase-adminsdk-fbsvc@<project_id>.iam.gserviceaccount.com` and add the `Owner` role, which includes the roles needed for these permissions. Specifically:

| Role | Why it is needed |
|------|------------------|
| `roles/serviceusage.serviceUsageConsumer` | Allows `serviceusage.services.get`, which `firebase deploy` calls to verify `firestore.googleapis.com` is enabled. |
| `roles/firebaserules.admin` | Allows `firebaserules.rulesets.test` (compile check) and `firebaserules.releases.create`/`update` (publish the rules). |
