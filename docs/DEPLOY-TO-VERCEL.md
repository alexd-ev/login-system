# Deploying to Vercel
This deploys the [`frontend/`](../frontend/) app only. The same `firebaseConfig` values from the Firebase project at [console.firebase.google.com](https://console.firebase.google.com) are needed for Vercel.

A Vercel account is required. Go to [Vercel](https://vercel.com) -> Sign Up/Log In -> choose Continue with GitHub and authorise Vercel to access your GitHub account when prompted if have not already. Then on the Vercel dashboard, import the GitHub project. Granting access to the repository may be required.

On the 'Configure Project' screen:

| Field | Set to |
|-------|--------|
| Root Directory | `frontend` |
| Application Preset | Next.js (if not auto-detect) |

Still on the same screen, expand 'Environment Variables' and add each row below. For each one: type the name in the left box, the value in the right box, click Add. Or can import [`.env`](../.env). Hide the `FIREBASE_SERVICE_ACCOUNT_KEY_BASE64` value after saving and remove `CORS_ORIGIN` and `PORT` on import. For the `NEXT_PUBLIC_APP_URL` can use this format: `https://<project_name>.vercel.app/`

| Name |
|------|
| `NEXT_PUBLIC_FIREBASE_API_KEY` |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` |
| `NEXT_PUBLIC_FIREBASE_APP_ID` |
| `NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID` | 
| `FIREBASE_SERVICE_ACCOUNT_KEY_BASE64` |
| `NEXT_PUBLIC_APP_URL` |
| `NEXT_PUBLIC_APP_NAME` |

Deploy and wait for the build to finish. Vercel may add a unique hash to the subdomain of the app URL. If so go to the project and delete the `NEXT_PUBLIC_APP_URL` variable and recreate with the 'Config' option with the URL Vercel gave as the value, then redeploy. Once it's live go to the public URL.

## Authorize the Vercel domain in Firebase

Google sign-in (`signInWithPopup`/`signInWithRedirect`) only works from hosts listed in
Firebase Auth's **Authorized domains**. A new Vercel deployment is a new hostname, so
without this step the popup fails with:

```text
auth/unauthorized-domain
This domain is not authorized for OAuth operations for your Firebase project.
Edit the list of authorized domains from the Firebase console.
```

In the [Firebase console](https://console.firebase.google.com) open
**Authentication → Settings → Authorized domains → Add domain** and add the exact
Vercel hostname, without a path or protocol, for example:

```text
login-system-alex-9269.vercel.app
login-system-git-main-alex-9269.vercel.app
```

Add every hostname you actually serve from — production and any preview URLs you test.
Firebase does not support wildcards, and Vercel preview hostnames change per deployment,
so add the specific preview host when you need to test sign-in on one.

To add domains programmatically with the Identity Toolkit Admin API:

```bash
PROJECT_ID=login-system-5a5b1

# Read the current list first so you don't overwrite it.
curl -s \
  -H "Authorization: Bearer $(gcloud auth print-access-token)" \
  "https://identitytoolkit.googleapis.com/admin/v2/projects/$PROJECT_ID/config" \
  | jq .authorizedDomains

curl -s -X PATCH \
  -H "Authorization: Bearer $(gcloud auth print-access-token)" \
  -H "Content-Type: application/json" \
  "https://identitytoolkit.googleapis.com/admin/v2/projects/$PROJECT_ID/config?updateMask=authorizedDomains" \
  -d '{"authorizedDomains":["localhost","login-system-5a5b1.firebaseapp.com","login-system-5a5b1.web.app","login-system-alex-9269.vercel.app","login-system-git-main-alex-9269.vercel.app"]}' \
  | jq .authorizedDomains
```

The PATCH replaces the whole list, so include the existing entries in the request.
Changes take effect immediately; reload the app before retrying sign-in.
