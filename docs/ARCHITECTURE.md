# Architecture
## System Overview
The system has three parts: a Next.js frontend (deployed to Vercel), an Express API running as a single Cloud Function (optional deployed to Firebase, requires the Blaze plan), and Firebase services (Auth, Firestore) used by both. There's no local emulator, so the app always talks to a real Firebase project (use a free project for local development).

The frontend is server-rendered (Server Actions, [`proxy.ts`](../frontend/src/proxy.ts), `/api/auth/session`), so it needs a server host. It deploys to Vercel's free Hobby tier rather than Firebase Hosting, since Firebase Hosting's SSR integration runs on Cloud Functions/Cloud Run and requires Blaze even at zero traffic but Vercel does not.

```mermaid
flowchart TB
    subgraph Browser
        UI["Next.js 16 App<br/>(React 19)"]
    end

    subgraph Vercel
        SC["Server Components<br/>+ Server Actions"]
        PROXY["proxy.ts<br/>(session cookie check)"]
    end

    subgraph "Cloud Functions v2"
        API["Express API (fat lambda)<br/>/api/*"]
        MW["auth middleware<br/>(verifies ID token)"]
    end

    subgraph Firebase
        AUTH["Authentication"]
        FS[("Firestore")]
    end

    UI -->|"page requests"| PROXY --> SC
    UI -->|"sign-in, realtime data<br/>(client SDK)"| AUTH
    UI -->|"onSnapshot subscriptions<br/>(guarded by security rules)"| FS
    UI -->|"Bearer ID token"| MW --> API
    SC -->|"Admin SDK"| FS
    SC -->|"verify session cookie"| AUTH
    API -->|"Admin SDK"| FS
```
