# KerriPlay — Firebase setup

The social layer uses the same Firebase project already configured in `index.html`.

## Enable these services

1. Firebase Console → Authentication → Sign-in method → enable **Email/Password**.
2. Firebase Console → Firestore Database → create a database.
3. Firebase Console → Storage → get started. **Cloud Storage for Firebase currently requires the Blaze pay-as-you-go plan**, even if your usage stays within no-cost quotas. Link billing only if you accept that requirement; set budget alerts first.
4. In Authentication → Settings → Authorized domains, make sure `calcukerriai.github.io` is present.

## Deploy security rules

From a local copy of this repository, with Firebase CLI installed and logged in:

```bash
firebase deploy --only firestore,storage
```

The repository contains `firebase.json`, `firestore.rules`, `firestore.indexes.json`, and `storage.rules`. Do not launch the social features with open/test rules.

## Current E2EE limitations — read before using

The prototype uses browser Web Crypto: ECDH P-256 + HKDF + AES-256-GCM. Message text and selected media are encrypted in the browser before writing to Firestore. The private key is stored as a non-extractable CryptoKey in IndexedDB on that device.

This is **not Signal Protocol**: there is no Double Ratchet, no forward secrecy, no post-compromise security, and no multi-device key synchronization or encrypted key backup. If browser data is cleared or the user changes device, old messages may become unreadable. Both participants see the same short conversation fingerprint in the chat header; compare it out of band before trusting the conversation. Do not describe this prototype as audited or suitable for high-risk communication.

## Current feature status

- Email/password registration and login: implemented in the client.
- Profile display name, editable username, and avatar: implemented.
- Friend requests: client and Firestore rules included.
- Text chat and encrypted media payloads: client prototype.
- Game invitations: Firestore listener and room-code handoff.
- Voice messages and calls: intentionally absent.

Before public launch, add automated Firestore rules tests, rate limiting for friend requests, abuse/report/block flows, upload quotas, email verification enforcement, a recovery strategy, and an independently reviewed E2EE protocol.
