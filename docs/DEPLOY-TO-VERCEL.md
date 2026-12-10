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

## Authorise the Vercel domain in Firebase
This step is needed for Google sign-in functionality on the deployed URL. Because `signInWithPopup`/`signInWithRedirect` only works from hosts listed in
Firebase Auth's Authorised domains, a new Vercel deployment is a new hostname.

In the [Firebase console](https://console.firebase.google.com) select the correct project, Authentication > Settings > Authorised domains > Add domain and add the exact Vercel URL. This can also be done with the Vercel preview development URLs. Reload the web app.
