# Savvy Privacy Policy

**Version / effective date:** 2026-11-29

**Operator / controller:** Savvy, operated by Ryan Bundy (an individual)

**Contact:** [bundyryan011@gmail.com](mailto:bundyryan011@gmail.com)

This policy explains how Savvy ("we," "us") handles information in the Savvy iPhone app. Savvy is operated by Ryan Bundy, an individual. There is no company or separate trade-name entity. Savvy is intended for use in the United States.

This policy is also our **notice at collection**. We honor the rights and practices described here for every user, including rights under the California Consumer Privacy Act as amended by the CPRA (CCPA/CPRA), the Colorado Privacy Act, and similar state laws (including Virginia, Connecticut, Utah, Texas, and Oregon), and under the GDPR, UK GDPR, and Swiss law where they apply. Some of those laws apply only after a service reaches a size or revenue threshold. We follow this policy whether or not a particular law already applies to us.

To make a privacy request, email [bundyryan011@gmail.com](mailto:bundyryan011@gmail.com). You can also delete your account in the app.

## 1. Notice at collection

We collect the categories of personal information listed below, for the purposes listed below. We do **not** sell personal information. We do **not** share personal information for cross-context behavioral or targeted advertising. We do **not** use sensitive personal information beyond what is needed to provide the account and to verify age.

| Category | Examples | Sources | Main purposes | Sold or shared? |
| --- | --- | --- | --- | --- |
| Identifiers | Email, account ID, IP address | You; your device; our processors during sign-in and lookups | Create and secure your account; run lookups; security | No |
| Account login information | Email and hashed password | You; Supabase Auth | Sign-in and account security | No |
| Age-verification data | Birth month and year | You, at the age gate | Confirm you are 13 or older | No |
| Commercial and preference information | Optional favorite stores, primary store, and monthly spend range; on-device comparison ledger, meter, and comparison chart | You | Remember optional onboarding choices; record listed comparisons on your device | No |
| Internet or network activity | Sign-in times and IP; barcode and store-domain lookup requests; Expo Update checks (IP, a random install identifier, platform and runtime version, and update identifiers) | You; your device; our processors | Sign-in, security, product, price, or coupon lookups; and app updates | No |
| User reports | A "Wrong item?" report: the barcode, the product title we showed, the catalog source, an optional note of at most 140 characters, a hash of your account ID, and the time of the report | You; our processors | Review and fix a wrong product match | No |
| Agreement records | `terms_version`, `privacy_version`, and `agreed_at` | You, at sign-up | Record that you agreed to the Terms and this policy | No |

We do not collect photos, precise geolocation, or biometric identifiers. Camera frames are used only to read a barcode and are not saved or uploaded. If you use Face ID, it stays on your iPhone; we never receive your face or a Face ID template.

Retention is described in section 10. Your rights, including the rights to know, delete, correct, and opt out, are described in section 11. We honor Global Privacy Control (GPC) and other universal opt-out signals where we receive them. Because we do not sell or share personal information and do not do targeted advertising, those signals do not change our practices today.

## 2. What Savvy does

Savvy lets you scan a product barcode, or type one if the camera is not available, to see last-seen prices and store coupon codes from third-party sources. A typed barcode uses the same lookup as a scan. Prices are estimates. They may differ in store or online.

## 3. Information we collect

If you create an account, we collect:

- Your email address, which is used as your account login
- Your password, which is hashed and handled by Supabase Auth. We do not store your password in plain text.
- An account ID
- Information stored in your Supabase profile (`public.profiles`):
  - Birth year and month, used only to check that you are 13 or older
  - The Terms of Service and Privacy Policy versions you agreed to (`terms_version` and `privacy_version`), and the time you agreed (`agreed_at`)
  - Optional onboarding answers: favorite stores (`favorite_stores`), a monthly spend range (`monthly_spend_range`), and a primary store (`primary_store`). We no longer ask a top-categories question. If a profile still has an old answer, we will delete it.
  - Whether onboarding is done (`onboarding_done`)

The version string for the Terms and this Privacy Policy is the effective date of each document, in YYYY-MM-DD form. The version of this policy is 2026-11-29. We store `terms_version`, `privacy_version`, and `agreed_at` when you agree at sign-up.

Supabase, which runs our accounts, may also process sign-in times and IP addresses as part of signing you in and securing the service.

If you say you are under 13, we do not create an account and we do not collect your email or password. We keep a block flag on your iPhone only, so the age check cannot be immediately tried again.

When you look up a product, the barcode you scan or type is sent as described in section 8. The comparison ledger, lookup cache, Face ID setting, and under-13 flag stay on your iPhone, as described in section 6.

If you send a "Wrong item?" report, we also collect the barcode, the product title we showed, the catalog source if we have one, and any optional note you type (at most 140 characters). We store a hash of your account ID with the report, not the raw account ID, and we do not store your IP address on the report. You must be signed in to send a report. Do not include personal information in the note. We do not collect a photo with the report.


## 4. Camera

Savvy uses the camera only to read product barcodes. Camera images are not saved, not written to your camera roll, not uploaded, and not used to recognize faces.

If you deny camera access, you can type the barcode. A typed barcode uses the same lookup as a scan.

## 5. Face ID

If you turn on Face ID, it runs on your iPhone only, using Apple's tools. The Face ID setting is kept on your iPhone only. Savvy never receives biometric data, including your face or a Face ID template. You can use your password instead.

## 6. What stays on your iPhone only

These stay on your iPhone and are not synced to Supabase:

- The comparison ledger (your listed comparisons, the meter, and the comparison chart)
- The on-device lookup cache (last-seen prices from UPCitemdb and Open Prices, kept for 24 hours)
- Your Face ID setting
- The under-13 block flag, if one was set

The meter stays on the device. Coupons are not written to Savvy's database. The price server keeps a separate short cache of the UPCitemdb and Open Food Facts part of a lookup, as described in section 8. Open Prices rows are not stored on the price server.

## 7. How we use information and lawful bases

We use this information to:

- Create and secure your account
- Confirm you are 13 or older and record your agreement to the Terms and this policy
- Show product information, last-seen prices, and coupon codes
- Remember optional onboarding choices, such as your primary store
- Review "Wrong item?" reports so we can fix a bad product match
- Respond to your requests and keep the service working

We use your email to operate your account and to send only authentication mail (verification and password reset). We do not send marketing email.

We do not use your information for third-party advertising, targeted advertising, or profiling that produces legal or similarly significant effects about you.

Where the GDPR, UK GDPR, or Swiss law applies, we rely on these lawful bases:

- **Contract:** your email, hashed password, account ID, and agreement records, the processing needed to provide the app (including barcode lookups for product data, last-seen prices, and coupons), and the processing needed to review a wrong-item report you send
- **Legitimate interests:** signing you in securely, processing IP addresses and sign-in times to operate and secure the service, and preventing abuse of the price server (including storing your account ID, a keyed hash of your IP address, and lookup counts, and caching some lookup results), as described in sections 8 and 10. You may object to processing based on legitimate interests as described in section 11.
- **Consent:** optional onboarding answers (favorite stores, monthly spend range, primary store, and whether onboarding is done). You may skip these or later ask us to delete them.
- **Legal obligation:** the 13+ age check (birth month and year) and deleting a child's data if we learn we collected it, so we can follow child-privacy rules such as COPPA

## 8. Processors and recipients

We do not sell your information. We do not share it for advertising, and we do not use ad trackers.

These are the processors and recipients that receive personal information so the app can work:

**Supabase** is our processor for accounts. Data is hosted in the United States in AWS region us-west-2. Supabase Auth receives your email and hashed password. Your profile in `public.profiles` receives your birth year and month, `terms_version`, `privacy_version`, `agreed_at`, optional onboarding answers, and `onboarding_done`. Supabase may also process sign-in times and IP addresses. See [Supabase's privacy policy](https://supabase.com/privacy).

**Savvy's price server** is operated by us and hosted on Supabase as an Edge Function. For product, price, and coupon lookups, the app calls this server with your sign-in token. The server passes the barcode on to UPCitemdb, Open Prices, and Open Food Facts, and the store domain on to Caramel. Those services see the price server's requests, not your IP address. The price server receives the barcode, the store domain, your sign-in token, and your IP address as part of normal network traffic. To prevent abuse and stay within provider limits, it stores: your account ID, when you are signed in, and a keyed hash of your IP address, together with per-day lookup counts, for at most 8 days (the current UTC day plus 7); short-lived per-request timestamps for those same keys, which are typically deleted after 2 minutes, or by the next daily purge (up to about 24 hours) when traffic is low; a daily total count of UPCitemdb lookups, with no user or device details, to stay within UPCitemdb's limits; and a short cache of the UPCitemdb and Open Food Facts part of a lookup, keyed by barcode, for 12 hours when the lookup found offers and 6 hours when it did not, and deleted within a day of expiry. Expired cache rows are purged daily. That cache holds no user data and does not include Open Prices rows. The IP hash is keyed with a dedicated secret. Raw IP addresses are never stored. Open Prices rows are fetched at lookup time and are not stored on the price server. Coupon results may be kept in the function's memory for about 10 minutes per store domain; they are not written to Savvy's database. Supabase may also process request details such as IP addresses as part of running the function. See [Supabase's privacy policy](https://supabase.com/privacy).

**Wrong-item reports** are stored in Savvy's database, hosted on Supabase. You send a report through Savvy's price server, using your sign-in token. The report row stores a hash of your account ID (not the raw account ID and not your IP address), the barcode, the product title we showed, the catalog source, an optional note of at most 140 characters, and the time of the report. The price server may see your IP address as part of normal network traffic, but the report row does not store it. Reports are not passed on to UPCitemdb, Open Prices, Open Food Facts, or Caramel. You can add a report when you are signed in; you cannot read or change stored reports. We may limit how many reports you can send. See [Supabase's privacy policy](https://supabase.com/privacy).

**UPCitemdb** ([upcitemdb.com](https://www.upcitemdb.com)). The price server sends the barcode to UPCitemdb's free trial API, which returns last-seen prices provided as-is. UPCitemdb sees the price server's request, not your IP address. Prices older than 90 days are not shown. Those last-seen prices may be cached on your iPhone for 24 hours. The UPCitemdb part of a lookup, together with any Open Food Facts product data from the same lookup, may also be cached on Savvy's price server for 6 to 12 hours, and deleted within a day of expiry, as described above. That server cache is keyed only by barcode and holds no user data. Offer links may redirect through upcitemdb.com and may carry UPCitemdb affiliate tracking. UPCitemdb, not Savvy, may earn a commission. This does not change the price you pay. Savvy has no affiliate deals of its own. See [UPCitemdb's terms](https://upcitemdb.com/terms).

**Caramel** ([grabcaramel.com](https://grabcaramel.com)). The price server passes coupon requests on to Caramel (the store site and a result limit). Caramel sees the price server's requests, not your IP address. Caramel typically does not receive your email. Codes are provided as-is and may not work. Coupons are not written to Supabase. See [Caramel's terms](https://grabcaramel.com/terms).

**Open Prices** ([prices.openfoodfacts.org](https://prices.openfoodfacts.org)), an Open Food Facts project. The price server sends the barcode to Open Prices, which returns shelf prices that shoppers reported, each backed by a photo of a price tag or receipt. No location, ZIP code, account, or device details are sent. Open Prices sees the price server's request, not your IP address. Prices older than 90 days are not shown. Shopper-reported prices are last-seen figures provided as-is, and your store may differ. They may be cached on your iPhone for 24 hours. They are not written to Savvy's database and are not stored on Savvy's price server. A price-report link opens the Open Prices page for that barcode in your browser, and Open Prices then receives your IP address under its own policies. Contains information from Open Prices (prices.openfoodfacts.org), made available here under the Open Database License (ODbL): https://opendatacommons.org/licenses/odbl/1-0/

**Open Food Facts** ([openfoodfacts.org](https://openfoodfacts.org)). The price server sends the barcode to Open Food Facts to get the product name, brand, and a pack photo link. Open Food Facts sees the price server's request, not your IP address. Your iPhone then loads the pack photo from Open Food Facts' image server (images.openfoodfacts.org), which receives your IP address when the photo loads. We do not display product photos from UPCitemdb. Product names and photos include data from Open Food Facts, available under the [Open Database License](https://opendatacommons.org/licenses/odbl/1-0/). Photos are [CC BY-SA](https://creativecommons.org/licenses/by-sa/4.0/). Open Food Facts does not guarantee accuracy.

When you tap a link in Savvy, such as an offer, a price report, or a source or license credit, it opens in your browser. That site receives your IP address and standard browser data under its own privacy policy. Savvy does not receive what you do there.

Apple and iOS may also collect standard App Store and device data under Apple's own policies. We do not use that data for advertising.

**Expo** ([expo.dev](https://expo.dev)), through Expo Application Services (EAS) Update. When the app launches, it contacts Expo's update service to check for an update. That request exposes your IP address as ordinary network traffic, and sends a random identifier for this install of the app (`EAS-Client-ID`, which is not derived from your hardware, Apple account, or Savvy account), the device platform and operating system, the app's runtime or build version, identifiers for the update that is running, and sometimes identifiers of updates that failed to launch or, once, a short launch-error text (at most 1,024 characters). It does not send your name, email, or Savvy account ID. Expo acts as our processor (service provider) for delivering updates. Expo may store the install identifier and IP address with the request record, and says launch-error text in raw logs is deleted after 3 days. See [Expo's privacy policy](https://expo.dev/privacy) and Expo's [store privacy declarations for updates](https://docs.expo.dev/eas-update/store-privacy-declarations/).

We may add other data sources later. We will update this policy, and ask you to agree to it again in the app, before a new data source receives information from your lookups.

## 9. Sale, sharing, advertising, profiling, and sensitive information

We do not sell personal information. We do not share personal information for cross-context behavioral advertising or targeted advertising. We do not use ad trackers. We do not do targeted advertising or profiling to advertise to you or to make automated decisions that have legal or similarly significant effects.

We treat birth month and year as age-verification data only. We use it to confirm you are 13 or older, and for no other purpose.

Account login information (your email and password) and birth month and year may be treated as sensitive personal information under some laws. We use that information only as needed to provide the account and to verify age. We do not use it to infer characteristics about you, and we do not use it for advertising.

## 10. How long we keep information

Account data is kept while your account is open.

When you delete your account in the app, we delete your Supabase login and profile, plus the on-device comparison ledger, lookup cache, Face ID setting, and session. We also delete that account's lookup and coupon rate-limit rows, and that account's wrong-item reports, right away. Those rate-limit rows do not include your email or name. Keyed IP-hash counters and shared signed-out rate-limit rows are not unique to your account and expire through the regular purge (timestamps typically within 2 minutes, or up to about 24 hours when traffic is low; daily counts at most 8 days). The under-13 block flag, if one is on the device, stays on the iPhone so an underage person cannot immediately try to sign up again.

Savvy does not keep app logs after deletion. Rate-limit rows that are not unique to your account expire through the purge described above. Supabase may keep its own platform and auth logs under [Supabase's retention policy](https://supabase.com/privacy), which we do not control.

| Data | Purpose | Where it is stored | How long we keep it |
| --- | --- | --- | --- |
| Email, hashed password, account ID | Account and sign-in | Supabase Auth (us-west-2) | While your account is open; deleted when you delete your account |
| Birth month and year | Age verification (13+) only | Supabase profile | While your account is open; deleted when you delete your account |
| `terms_version`, `privacy_version`, `agreed_at` | Record of agreement | Supabase profile | While your account is open; deleted when you delete your account |
| Optional onboarding answers and `onboarding_done` | Remember your choices | Supabase profile | While your account is open, until you ask us to delete them, or when you delete your account |
| Comparison ledger, meter, and comparison chart | Record listed comparisons and show the on-device comparison chart | Your iPhone only. The ledger, meter, and comparison chart stay on your iPhone and are not sent to our servers. | Until you delete your account (which clears them) or delete the app |
| On-device lookup cache (last-seen prices) | Avoid repeat lookups | Your iPhone only | Up to 24 hours, and cleared when you delete your account |
| Server lookup cache (UPCitemdb and Open Food Facts part only; no Open Prices rows and no user data) | Avoid repeat lookups and stay within provider limits | Savvy's price server (private tables, not readable by other users) | 12 hours when offers were found, 6 hours when none were, and deleted within a day of expiry. Expired rows are purged daily. |
| Account rate-limit rows (lookup and coupon daily counts keyed by account ID) | Security and abuse prevention | Savvy's price server (private tables, not readable by other users) | At most 8 days (the current UTC day plus 7). Deleted right away when you delete your account. |
| Keyed IP-hash and shared signed-out rate-limit rows (daily counts) | Security and abuse prevention | Savvy's price server (private tables, not readable by other users) | At most 8 days (the current UTC day plus 7). These are not deleted when you delete your account; they expire through the daily purge. |
| Rate-limit timestamps | Enforce per-minute limits | Savvy's price server (private tables, not readable by other users) | Typically deleted after 2 minutes. If traffic is low, they may remain until the next daily purge (up to about 24 hours). |
| Daily UPCitemdb total count | Stay within UPCitemdb's daily limit | Savvy's price server | The current day's total; no user or device details |
| Face ID setting | Optional device unlock | Your iPhone only | Until you turn it off or delete your account. Savvy never receives biometric data. |
| Under-13 block flag | Stop underage re-entry | Your iPhone only | Stays on the device; not tied to an account |
| "Wrong item?" reports (hashed account ID, barcode, product title shown, catalog source, optional note of at most 140 characters, and time of the report) | Review and fix a wrong product match | Savvy's database on Supabase (private table; other users cannot read it) | Until you delete your account, or 90 days after the report is sent, whichever comes first. We delete that account's reports right away when you delete your account. |
| Barcode (scanned or typed) | Product, last-seen price, and coupon lookups | Sent to the price server (pass-through to UPCitemdb, Open Prices, and Open Food Facts). The barcode may be stored as the key of the server lookup cache for 6 to 12 hours, and deleted within a day of expiry, with no user data. | Other recipients follow their own policies |
| IP address | Normal network traffic for sign-in and lookups; abuse prevention | Supabase Auth; the price server (a hash keyed with a dedicated secret is stored, never the raw IP); the host of a pack photo when your iPhone loads it (Open Food Facts); a third-party site if you tap a link that opens in your browser | The price server never stores the raw IP. It stores a hash of the IP, keyed with a dedicated secret, with the rate-limit counters described above. Daily counts for those hashes are kept at most 8 days. Supabase follows [its retention policy](https://supabase.com/privacy). Other recipients follow their own policies. |
| Expo Update request data (IP address; a random install identifier; platform and runtime or build version; update identifiers; and sometimes failed-update identifiers or short launch-error text) | Check for and deliver app updates | Sent to Expo, our processor; not stored in Savvy's database | Retained by Expo under [its privacy policy](https://expo.dev/privacy). Expo says launch-error text in raw logs is deleted after 3 days. We do not store this data in Savvy's database. |
| Camera images | Read a barcode only | Not stored and not uploaded | Not kept |
| Face or other biometrics | Face ID, if you turn it on | On your iPhone only, through Apple | Controlled by iOS. Savvy never has this data. |

## 11. Your privacy rights and how to make a request

Depending on where you live, you may have some or all of the rights below. We honor them for every user.

- **Know / access:** ask us what personal information we have about you and how we use it, including the categories, sources, purposes, and recipients described in this policy, and ask for a copy.
- **Portability:** ask us for a copy of the personal information you have provided, in a commonly used electronic format.
- **Delete:** ask us to delete your personal information. You can also delete your account in the app, which deletes your Supabase login and profile, plus the on-device comparison ledger, lookup cache, Face ID setting, and session, that account's lookup and coupon rate-limit rows, and that account's wrong-item reports. Keyed IP-hash counters and shared signed-out rate-limit rows expire through the purge described in section 10. The under-13 block flag, if present, stays on the device as described above. We do not offer a "deactivate only" option.
- **Correct:** ask us to correct inaccurate personal information.
- **Opt out of sale, sharing, and targeted advertising:** we already do not sell or share personal information and do not do targeted advertising. You may still send us an opt-out request. We honor GPC and other universal opt-out signals where we receive them.
- **Limit use of sensitive personal information:** we already limit birth month and year to age verification, and account login information to providing the account. We do not use sensitive personal information to infer characteristics or for advertising.
- **Withdraw consent:** you may withdraw consent for optional onboarding answers by emailing us and asking us to delete them. You may also turn off Face ID on your device, deny camera access in iOS Settings (you can still type a barcode), delete your account, or stop using the app.
- **Object or restrict:** where the GDPR or a similar law applies, you may object to processing based on legitimate interests, or ask us to restrict processing in certain cases.
- **Appeal:** if we refuse a request, you may appeal by emailing us, as described below.
- **Complain:** you may complain to a supervisory authority or attorney general, as described below.

**How to make a request.** Email [bundyryan011@gmail.com](mailto:bundyryan011@gmail.com). Tell us what you want (for example, know, access, copy, delete, correct, opt out, withdraw consent, object, or restrict). You can also delete your account in the app.

**How we verify a request.** We will verify that the request comes from you, usually by matching the email address to the one on the account. We may ask for limited additional information to confirm it is you. We will use that information only to verify and complete the request.

**Authorized agents.** You may have an authorized agent submit a request for you. The agent should email [bundyryan011@gmail.com](mailto:bundyryan011@gmail.com) with proof that you authorized them, such as a signed permission or a power of attorney. We may still contact you to confirm the request, and we may deny it if we cannot verify you or the agent's authority.

**Timing.** We will respond within 45 days. If we need more time, we may take up to another 45 days and will tell you why. If we refuse a request, we will tell you why and how to appeal.

**Appeals.** To appeal, email [bundyryan011@gmail.com](mailto:bundyryan011@gmail.com), say that you want to appeal, and explain why you disagree. We will review the decision and respond within 45 days. If we still refuse, you may contact the attorney general or other privacy authority in your state or country. Colorado residents may contact the [Colorado Attorney General](https://coag.gov/). If the GDPR or UK GDPR applies, you may also complain to a supervisory authority, such as your EU member state's data protection authority or the [UK Information Commissioner's Office](https://ico.org.uk/).

**Non-discrimination.** We will not deny you the service, charge you a different price, or give you a different level of service because you exercised a privacy right.

## 12. Children

Savvy is not directed at children under 13. You must be 13 or older to create an account.

We ask for birth month and year in a neutral age check before we collect an email or password. The age screen does not nudge a child to enter an older age. If the age given is under 13, we block sign-up, do not create an account, and keep a block flag on the device only so the age check cannot be immediately tried again.

If we learn that we collected personal information from a child under 13, we will delete it.

## 13. Do Not Track and universal opt-out signals

The California Online Privacy Protection Act (CalOPPA) asks us to say how we respond to Do Not Track (DNT) signals, how we announce changes, and the effective date of this policy (2026-11-29). Changes are described in section 16.

Savvy is an iPhone app. It is not a website, and it does not use advertising cookies or ad trackers. Ordinary browser DNT signals are not sent to the app, and the app does not respond to them. We do not allow third-party advertising networks to collect information about you over time and across third-party websites or apps.

We honor Global Privacy Control (GPC) and other universal opt-out signals where we receive them, including if we later operate a website that can receive those signals. We do not sell or share personal information and do not do targeted advertising, so those signals do not change our practices today.

The processors and recipients listed in this policy receive only the information described here, so they can look up products, last-seen prices, or coupons, or run the account service.

## 14. International transfers

Account data is hosted in the United States, in Supabase's AWS region us-west-2. The price server, lookup requests to UPCitemdb, Open Prices, Open Food Facts, and Caramel, and Expo Update checks, may also be processed in the United States or in other countries under those services' own policies.

If personal information is transferred from the European Economic Area, the United Kingdom, or Switzerland, we rely on Standard Contractual Clauses or another lawful transfer mechanism where they apply, including those offered by our processors.

## 15. Security and breach notice

We use HTTPS, hashed passwords through Supabase Auth, access controls so other users cannot read your account data, and rate limits on lookups. No method of transmission or storage is completely secure.

If we become aware of a data breach that requires notice under applicable law, we will notify affected users and, where required, regulators, without unreasonable delay and within the time those laws require. For example, when Colorado's breach-notice law applies, that time is no later than 30 days after we determine that a breach occurred.

## 16. Changes to this policy

The effective date and version of this policy is 2026-11-29, shown at the top.

We will post an updated policy in the app and change the effective date and version at the top. For material changes, we will give notice in the app or by email, and we may ask you to agree to the new policy before you keep using your account. A new agreement is stored as a new `privacy_version` (the new effective date) and `agreed_at`.

## 17. Who is responsible

The controller of personal information processed through Savvy is Ryan Bundy, an individual, operating Savvy.

Email: [bundyryan011@gmail.com](mailto:bundyryan011@gmail.com)

We do not publish a postal address. We do not send marketing mail.
