# Privacy Policy

Effective date: December 5, 2026

Published by: IG Studios
Contact: contact@tankflora.net

This policy describes how the Tankflora app ("the app") handles your information. It is written in plain
language and describes what the app does.

## Who is responsible

IG Studios is responsible for the personal data described in this policy. In data protection language, we are
the "data controller": we decide why and how your data is used. You can reach us at contact@tankflora.net.

## What we collect

- **Nothing about your tanks, if you never sign in.** The app works fully on your device with no account. We
  do not receive your tanks, tests or photos. The app does share an anonymous app id with RevenueCat so it can
  tell whether you have a subscription (see "Purchases"). The app also asks our server for the latest news
  message and the minimum app version when it opens (see "News inside the app"), and asks Expo for app
  updates (see "App updates").
- **Usage statistics, only if you choose to share them.** See "Usage statistics (optional)".
- **If you sign in:** your email address (or the Apple or Google account identifier you sign in with), your
  subscription status (whether it is active, and its renewal or end date) and, while you have an active
  subscription, the data in the app described under "What we send and when". We also keep:
  - an optional display name, if you set one in Account;
  - the last time you opened the app, with the app version and the platform (iPhone, iPad or Android) it ran
    on;
  - the support requests you send (see "Support requests");
  - if you are a Pro subscriber and turn on News And Updates, the push token of each device you turned it on
    for (see "News and update notifications (Pro)").
- The app does not include crash reporting or advertising tools.
- We do not sell your personal information.

## Usage statistics (optional)

Usage statistics are off unless you choose Share Usage Data, in the introduction or in Settings under Privacy.
They help us see which parts of the app are used and which are not.

- **What is sent:** which screens you open (the type of screen, not what is on it), actions such as adding a
  tank or logging a test, when you view the plans and the result of a purchase, whether you have the free or
  the Pro plan, the app version, the platform, basic device information such as the model and the system
  version, and a random id made on your phone.
- **What is never sent:** tank names, readings, notes, photos, your email address or your account id.
- **Not linked to you:** the statistics are not linked to your account and are not used for ads or to track
  you across other apps. IP addresses are discarded.
- **Who handles them:** PostHog, in the United States.
- **How long:** up to 12 months.
- **Turning it off:** switch Share Usage Data off in Settings. Sending stops at once and the random id is
  reset.
- Because the statistics are not linked to you, they cannot be found and deleted on request.

## News and update notifications (Pro)

Signed-in Pro subscribers can turn on News And Updates in Settings. It is off until you turn it on.

- **What is stored:** when it is on, the push token of your device, its platform and your account. A token is
  a code that lets a push service reach your device. We keep at most 10 devices per account.
- **How messages are sent:** we write the messages and send them through Expo's push service. They are
  delivered by Apple on iPhone and iPad and by Google Firebase Cloud Messaging on Android. A message may open
  a screen of the app when you tap it.
- **When the token is removed:** when you turn News And Updates off, the app removes the token at once. If
  your phone is offline at that moment, the app stops using the token at once and removes it from our servers
  the next time it is open while you are signed in and online. Until then, if you are still Pro, that phone
  can keep getting news. If you turn it off offline and then sign out, the removal waits until you sign in
  again on that phone. If your Pro plan ends, or notifications are turned off for the app in your phone's
  settings, the token is removed the next time the app runs while you are signed in, and retried the same way
  if that fails. If you sign out while your phone is offline, the token stays until you sign in again on that
  phone, another account turns News And Updates on there, or you delete your account. Until then, if you are
  still Pro, that phone can keep getting news. If you remove the app from your phone, nothing is removed from
  our servers at that moment. The token is deleted when Expo tells us during a send that the device no longer
  exists, or when you delete your account.
- Reminders you set in the app stay local notifications on your phone.

## App updates

When the app starts, it asks Expo whether there is a newer version of the app's code, and downloads it if
there is. Every installed app does this, with no account. The request carries:

- a random identifier made by the app for this installation,
- the platform (iPhone and iPad, or Android),
- which build of the app you have, its release channel, and the identifiers of the update it is running, the
  one it came with, the one it asks for and any that recently failed to start,
- if the app stopped with an error while starting, a short description of that error (at most 1,024
  characters), sent once with a later check.

As with any internet request, Expo also receives your IP address. The request does not include your tanks,
tests, photos, name or email address. The identifier is not linked to your account or to usage statistics.

## News inside the app

When the app opens, it asks our server for the latest message from us and for the minimum app version it
needs. These requests carry no account and no device id. The app remembers on your phone which message you
last saw.

## Support requests

If you are signed in, you can send us a category and a message from Settings. We store it with your account.
We read it together with your email address and display name, and we reply by email. We keep support requests
until you delete your account. Sending is limited to a few requests per hour.

## Who at IG Studios can see your account

A small number of authorized staff can use our admin tools to see your email address, display name, sign-in
method, sign-in and last-seen times and subscription status. They can also see counts of your synced records,
the name, volume and water type of your synced tanks, and your support requests. The people who run our
database project can reach all stored data, including your synced readings and notes. We log changes made in
the admin tools: configuration changes, changes to the status of support requests and the sending of push
messages. We do not log each time staff view a user or a support request.

## What stays on your device

- Your tanks, water tests, maintenance, equipment, livestock, reminders and settings are stored in a
  database on your phone.
- **Photos never leave your device.** This covers tank cover photos and the photo gallery. A new phone gets
  your tanks and readings, not your photos.
- Reminders are local notifications scheduled on your phone. They do not use a push service. News and update
  notifications are separate and optional (see above).
- Preferences (such as theme), your choice about usage statistics and which news message you last saw are kept
  in the app's local storage on your phone.
- **Ratings:** after you save something, the app may ask the App Store or Google Play to show its rating
  sheet. It does so only once you have used the app for at least 7 days, at most 3 times in all and at least
  30 days apart. The date you first used the app and the counts stay on your phone. A rating goes to the
  store, not to us.
- If you are signed out, none of your records is sent anywhere. Beyond the anonymous purchase id described
  under "Purchases", the app only reads news and version information from our server, checks Expo for app
  updates (see "App updates"), and sends usage statistics if you chose to share them.
- A CSV export is created on your phone. It leaves your phone only if you choose to share it. A CSV import is
  read on your phone, and the imported records are synced like any other only when sync is on.

## What we send and when

Your records are sent only when you are signed in and have an active subscription. Other data is sent in the
cases described in this policy: the purchase id, news and version requests, the app update check, usage
statistics if you chose them, and the account details and push tokens listed above.

- **Your records.** The app copies these to our database: tanks (name, volume, water type), water tests and
  readings, maintenance events, reminders, tank parameters, parameter definitions, pinned card values, test
  combinations, equipment items, schedules and services, livestock entries and changes, parameter ranges and
  chart settings. Photos are not included. The copy is kept so you can use the app on another phone.
- **Sign-in.** Sign in with Apple and Google are handled by Apple and Google. The app passes their sign-in
  token to our account service. When you sign in with Apple, or link Apple to a Google or email account, we
  also keep an Apple refresh token for your account, only so we can revoke the app's Apple authorization when
  you delete your account. Email sign-in sends a one-time code to your address. When you sign in with Google,
  what we keep may include your name and the web address of your profile picture, as shared by Google.
- **Who handles it for us (processors).**
  - Supabase: hosts the account service and database.
  - Brevo: delivers the sign-in emails sent by the account service.
  - Apple and Google: provide sign-in when you choose them, and handle payment for subscriptions.
  - RevenueCat: tells the app and our server whether your subscription is active (see "Purchases").
  - PostHog: receives usage statistics, only if you choose to share them.
  - Expo: delivers app updates, and delivers news and update notifications to Apple and Google.
  - Apple Push Notification service and Google Firebase Cloud Messaging: deliver those notifications to your
    phone.
- **Purchases.** Subscriptions are handled by the App Store and Google Play, and by RevenueCat, a purchase
  service that tells the app whether your subscription is active. RevenueCat receives an anonymous app id for
  every user, signed in or not. Once you sign in, it receives your account id together with your purchase
  status. When you sign out, the app goes back to the anonymous id. Our server receives that status from
  RevenueCat and keeps it with your account, so that only subscribers can sync. We do not see or store your
  payment details.

## Why we use your data

- **Your consent:** usage statistics (Share Usage Data) and news and update notifications (News And Updates).
  You can withdraw consent at any time with the same switch. This does not affect what was sent before. For
  news and update notifications, a switch-off made while your phone is offline is completed the next time the
  app is open, signed in and online (see "News and update notifications (Pro)").
- **To provide the service you asked for:** your account and sign-in, sync of your records, purchases and
  subscription status (through Apple, Google and RevenueCat), and replies to your support requests.
- **Our legitimate interest:** keeping the service secure and working (sign-in records, logs of staff actions,
  limits on support requests and the app update check) and supporting users (last-seen time, app version,
  platform and support requests).

## Where your data is processed

Our account database is hosted by Supabase in the United States. Some of the other providers listed above also
process data outside your country, including in the United States. This includes the app update check,
which every installed app sends to Expo. PostHog processes usage statistics in the
United States.

When your data goes to a provider in another country, the transfer relies on the standard contractual clauses
approved for such transfers (with the UK addendum for UK residents), and on the EU-US Data Privacy Framework
where the provider takes part in it. These are in our agreements with the providers.

## How long we keep it

- Data on your device stays until you delete it or remove the app.
- Your copy in our database stays while you have an account and an active subscription.
- If your subscription ends, sync stops and your copy in our database is kept for 90 days, then deleted. Your
  account and the data on your phone stay. If you subscribe again within 90 days, sync resumes with the copy.
  After that, the app uploads the data on your phone again.
- Push tokens, your display name, last-seen data and support requests are kept while your account exists and
  are deleted with it.
- Usage statistics are kept for up to 12 months.
- Deleting your account removes your account, your subscription status, your synced records, your push tokens,
  your support requests and your account settings from our database straight away. Backups held by our
  database provider may keep them for a limited time.

## Your choices

- **Export:** you can export your data as CSV from the app.
- **Share Usage Data:** switch it on or off in Settings, under Privacy. You can also choose in the
  introduction.
- **News And Updates:** switch it on or off in Settings. You can also turn notifications off for the app in
  your phone's settings.
- **Sign out:** this stops sync on that phone and removes that phone's push token; if your phone is offline,
  the removal is completed when you sign in again on that phone. RevenueCat goes back to the anonymous id.
  Your data stays on the phone.
- **Delete account:** Settings, Account, Delete Account. It deletes your account, your synced records, your
  push tokens and your support requests, and revokes the app's Sign in with Apple authorization if you used
  it. It does not erase data already on your phone, and it does not remove RevenueCat's customer record, which
  is kept under your account id. To have RevenueCat's record removed, write to contact@tankflora.net.
- **What stays on the device afterwards:** after sign out or account deletion, your tanks, readings and photos
  remain on the phone until you delete them or remove the app.
- **Ask us:** to ask about your data, write to contact@tankflora.net.

## Your rights

You have the right to access your data, to have it corrected or deleted, to get a copy of it, to ask us to
restrict how we use it, to object to processing that is based on our legitimate interest, and to withdraw
your consent at any time. For residents of the UK and the EU, these are rights under the UK GDPR and the
GDPR.

- **Deletion:** Settings, Account, Delete Account.
- **A copy:** use CSV export in the app for the records on your phone. For your account data, write to us.
- **Correction:** edit your records and your display name in the app. For anything else, write to us.
- **Restriction or objection:** write to contact@tankflora.net.
- **Consent:** use the Share Usage Data and News And Updates switches.
- **Anything else:** write to contact@tankflora.net.

Usage statistics cannot be matched to a person, so they cannot be accessed or deleted for one person.

## California residents

- We do not sell your personal information.
- We do not respond to browser "Do Not Track" signals. Usage statistics stay off unless you choose to share
  them.
- We do not let other companies use the app to track you across other apps or websites for advertising.
- To see, correct or delete your data, see "Your choices" and "Your rights" above, or write to
  contact@tankflora.net.

## Complaints

You can complain to a data protection authority. In the UK this is the Information Commissioner's Office
(ICO). In the EU, it is the authority in your country. We would be glad if you contacted us first, but you do
not have to.

## Children

The app is not directed at children under 13, and you must be at least 13 to create an account. The app does
not ask for your age. If we learn that a child under 13 has an account, we will delete it.

## Changes

If this policy changes, we will post the new version here and update the effective date. For changes to what
we collect or send, we will also tell you in the app.

## Contact

IG Studios, contact@tankflora.net
