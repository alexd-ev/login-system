# Deploying to Vercel
This deploys the [`frontend/`](../frontend/) app only. The same `firebaseConfig` values from the Firebase project at [console.firebase.google.com](https://console.firebase.google.com) are needed for Vercel.

A Vercel account is required. Go to [Vercel](https://vercel.com) -> Sign Up/Log In -> choose Continue with GitHub and authorise Vercel to access your GitHub account when prompted if have not already. Then on the Vercel dashboard, import the GitHub project. Granting access to the repository may be required.

On the 'Configure Project' screen:

| Field | Set to |
|-------|--------|
| Framework Preset | Next.js (should auto-detect) |
| Root Directory | 'Edit' next to it -> select `frontend` -> Continue |

Still on the same screen, expand 'Environment Variables' and add each row below. For each one: type the name in the left box, the value in the right box, click Add.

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

Deploy and wait for the build to finish. Once its live go to the public URL.
