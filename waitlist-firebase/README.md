# ETTORE waitlist backend (Firebase)

Sign-ups from the "Join the list" form are stored in **Cloud Firestore**, project `rense-shop`
(database `(default)`, location `eur3`, i.e. EU), collection `waitlist`.

- One document per email. Document id = SHA-256 of the lower-cased address, so the same address cannot be stored twice.
- Fields: `email`, `consent` (always `true`), `consentText` (the wording agreed to), `source`. Firestore also records each
  document's create time.
- `firestore.rules` lets the public site **create** a document with exactly those fields and nothing else. Reads, lists,
  updates and deletes are refused for everyone using the web API. The owner reads the list in the Firebase console.
- The web API key in `app.js` is a public identifier, not a secret; the rules are what protect the data.

View sign-ups: https://console.firebase.google.com/project/rense-shop/firestore/databases/-default-/data/~2Fwaitlist

Deploy rules: from this folder run `firebase deploy --only firestore --project rense-shop`.
Do not deploy these rules to any other Firebase project: they deny everything except creating waitlist entries.
