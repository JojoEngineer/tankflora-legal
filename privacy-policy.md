# Privacy Policy

> **DRAFT.** Not published. Needs the owner's review, then a legal review, before launch. Square brackets
> mark facts only the owner can fill in.

Effective date: [EFFECTIVE DATE]
Published by: [LEGAL NAME OR STUDIO]
Contact: [CONTACT EMAIL]

This policy describes how the Aquarium Tracker app handles your information. It is written in plain
language and describes what the app does.

## What we collect

- **Nothing about your tanks, if you never sign in.** The app works fully on your device with no account. We
  do not receive your tanks, tests or photos. If the app has a purchase service key, it does share an
  anonymous app id with RevenueCat (see "Purchases").
- **If you sign in:** your email address (or the Apple or Google account identifier you sign in with), and,
  while you have an active subscription, the data in the app described under "What we send and when".
- The app does not include analytics, crash reporting or advertising tools.

## What stays on your device

- Your tanks, water tests, maintenance, equipment, livestock, reminders and settings are stored in a
  database on your phone.
- **Photos never leave your device.** This covers tank cover photos and the photo gallery. A new phone
  gets your tanks and readings, not your photos.
- Reminders are local notifications scheduled on your phone. The app does not use remote push notifications.
- Preferences (such as theme) are kept in the app's local storage on your phone.
- If you are signed out, none of your records is sent anywhere. Only the anonymous purchase id described
  under "Purchases" is sent.
- A CSV export is created on your phone. It leaves your phone only if you choose to share it.

## What we send and when

Your records are sent only when you are signed in and have an active subscription. The purchase id under
"Purchases" is the one exception.

- **Your records.** The app copies these tables to our database: tanks (name, volume, water type), water
  tests and readings, maintenance events, reminders, tank parameters, parameter definitions, pinned card
  values, test combinations, equipment items, schedules and services, livestock entries and changes,
  parameter ranges and chart settings. Photos are not included. The copy is kept so you can use the app on
  another phone.
- **Sign-in.** Sign in with Apple and Google are handled by Apple and Google. The app passes their sign-in
  token to our account service. When you sign in with Apple, or link Apple to a Google or email account,
  we also keep an Apple refresh token for your account, only so we can revoke the app's Apple
  authorization when you delete your account. Email sign-in sends a one-time code to your address.
- **Who handles it for us (processors).**
  - Supabase: hosts the account service and database, in [DATABASE REGION].
  - Brevo: delivers the sign-in emails sent by the account service. [Unconfirmed, see Open questions.]
  - Apple and Google: provide sign-in when you choose them.
  - RevenueCat: tells the app whether your subscription is active (see "Purchases").
- **Purchases.** Subscriptions are handled by the App Store and Google Play, and by RevenueCat, a purchase
  service that tells the app whether your subscription is active. RevenueCat, a processor, receives an
  anonymous app id for every user, signed in or not, and your account id once you sign in, with your
  purchase status. Without a purchase service key (some test
  builds) the app uses a stand-in and no purchase data is sent.

## How long we keep it

- Data on your device stays until you delete it or remove the app.
- Your copy in our database stays while you have an account.
- If your subscription lapses, sync stops and your copy is kept for a period, then deleted. *Applies once
  purchases ship.* **DECIDED, NOT YET BUILT:** 60 to 90 days after the lapse. Resubscribing while signed in
  resumes sync within that period.
- Deleting your account removes your account and your synced records from our database straight away.
  Backups held by Supabase may keep them for a period set by Supabase. [Confirm with the owner.]

## Your choices

- **Export:** you can export your data as CSV from the app.
- **Sign out:** stops sync on that phone. Your data stays on the phone.
- **Delete account:** Settings, Account, Delete Account. It deletes your account and your synced records, and
  revokes the app's Sign in with Apple authorization if you used it. It does not erase data already on your
  phone.
- **What stays on the device afterwards:** after sign out or account deletion, your tanks, readings and photos
  remain on the phone until you delete them or remove the app.
- **Contact:** to ask about your data, write to [CONTACT EMAIL].

## Children

The app is not directed at children. [Owner and legal review: state the minimum age and what happens when
we learn a child has signed up.] The app does not ask for age.

## Changes

If this policy changes, we will update the date above and, for changes to what we collect or send, tell you
in the app. [Owner to confirm how.]

## Contact

[LEGAL NAME OR STUDIO], [CONTACT EMAIL]

---

## Facts this draft rests on

Each fact was checked by reading the file named. Paths are from the project root.

- Local database, no account needed: `docs/next-features.md` ("Online mode"),
  `frontend/aquariumtracker/src/data/`.
- 18 synced tables; `tanks.photo_path` is local-only: `frontend/aquariumtracker/src/data/sync-tables.ts`.
- The gallery table `tank_gallery_photos` is local-only: same file, `LOCAL_ONLY_TABLES`.
- Sync runs only when `pro === 'pro'` and signed in: `src/data/account-rules.ts` (`isOnline`).
- Subscription status comes from the RevenueCat SDK when a key is set, else a mock:
  `frontend/aquariumtracker/src/lib/entitlements-revenuecat.ts`, `entitlements-runtime.ts`,
  `entitlements-mock.ts`.
- Sign-in with Apple, Google (ID token) and email one-time code through Supabase Auth:
  `src/lib/auth-supabase.ts`, `package.json` (`expo-apple-authentication`, `@react-native-google-signin`).
- Session stored in AsyncStorage: `src/lib/auth-runtime.ts`.
- Account deletion: Edge Function verifies the token, deletes the user; `user_id` foreign keys cascade from
  `auth.users`: `supabase/functions/delete-account/handler.ts`,
  `supabase/migrations/20261127000000_sync_tables.sql`.
- Apple refresh token stored in `apple_tokens` (service role only) and revoked at Apple on deletion:
  `supabase/functions/apple-link/handler.ts`, `supabase/functions/delete-account/handler.ts`,
  `supabase/migrations/20261129000000_apple_tokens.sql`.
- No analytics, crash or ads package: `package.json` (read in full; none listed).
- Local notifications only: `app.json` (`enableRemoteNotifications: false`).
- CSV leaves the device only through the share sheet:
  `package.json` (`expo-sharing`), `src/lib/share-file.ts`.
- 60 to 90 day retention: decided, not built: `docs/next-features.md` ("Online mode").
- Privacy and terms links are placeholders (`url: null`): `src/data/paywall.ts` (`LEGAL_LINKS`).

## Owner steps

1. Host this policy on your own domain after review.
2. Put the URL in the App Store and Google Play listings, and in `LEGAL_LINKS` in
   `frontend/aquariumtracker/src/data/paywall.ts`.
3. Fill the placeholders: [LEGAL NAME OR STUDIO], [CONTACT EMAIL], [EFFECTIVE DATE], [DATABASE REGION].
4. Update the policy when sync or purchases go live. Publish it only after
   the `apple-link` and `delete-account` functions are deployed, since it claims Apple revocation.

## OPEN QUESTIONS

- Brevo is not mentioned anywhere in the repo (`supabase/config.toml` has no SMTP section enabled). The
  owner must confirm it is set as Supabase Auth's SMTP in the dashboard.
- Apple and Google are disabled in `supabase/config.toml` locally. Confirm the production dashboard settings.
- Backup retention at Supabase after account deletion: not in the code.
- Whether the Google sign-in package or Supabase stores anything beyond what is listed: not checked in
  native code.
