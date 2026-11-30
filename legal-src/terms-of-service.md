# Savvy Terms of Service

**Version / effective date:** 2026-11-29

**Operator:** Savvy, operated by Ryan Bundy (an individual)

**Contact:** [bundyryan011@gmail.com](mailto:bundyryan011@gmail.com)

These Terms are an agreement between you and Ryan Bundy, an individual operating Savvy ("we," "us"), for the Savvy iPhone app. There is no company or separate trade-name entity. Savvy is intended for use in the United States.

By creating an account, you must agree to these Terms and the Privacy Policy (version 2026-11-29). If you do not agree, do not create an account or use Savvy.

These Terms do not waive any consumer right that cannot be waived under applicable law.

## 1. Who can use Savvy

You must be 13 or older. If you are under 13, you may not create an account or use Savvy.

If you are 13 to 17, you may use Savvy only with permission from a parent or legal guardian. If a paid subscription is purchased for your use, that parent or legal guardian is responsible for it.

You must provide accurate information and keep your password confidential. You are responsible for activity on your account.

## 2. What Savvy is

Savvy lets you scan a barcode, or type one if the camera is not available, to see last-seen prices and store coupon codes from third-party sources. A typed barcode uses the same lookup as a scan. We are not a store, and we are not a party to any purchase you make.

You may report that a result is not your item. That report can include an optional short note (at most 140 characters). Do not include personal information in the note. We may use reports to review and improve a match. We may limit how many reports you can send, and we may refuse or delay a report that exceeds a limit.


## 3. Prices

Prices come from UPCitemdb and from Open Prices shopper reports. They are last-seen figures, provided as-is. They are estimates. They are not the price you will pay in a store or at online checkout. A scan can show several last-seen prices. It is not a list of every store.

Prices may differ in store or online.

We do not guarantee any price, offer, or availability.

## 4. Coupons

Coupon codes come from Caramel (grabcaramel.com) and are offered by stores, not by Savvy. They are provided as-is and may not work. We do not check every code.

The app sends price and coupon lookups through Savvy's price server, a function hosted on Supabase. It passes the barcode on to UPCitemdb, Open Prices, and Open Food Facts, and the store domain on to Caramel. Those services see the price server's requests, not your IP address. The server may limit lookups as described in section 8. To enforce those limits it stores your account ID, when you are signed in, and a hash of your IP address keyed with a dedicated secret, with daily counts, for at most 8 days (the current UTC day plus 7). Raw IP addresses are never stored. It also keeps a short cache of the UPCitemdb and Open Food Facts part of a lookup for 12 hours when offers were found and 6 hours when none were, and deleted within a day of expiry. Expired cache rows are purged daily. That cache holds no user data. Open Prices rows and coupons are not written to Savvy's database. A daily total count of UPCitemdb lookups, with no user or device details, is kept to stay within UPCitemdb's limits. The on-device lookup cache and the meter stay on your iPhone.

The in-app warning applies: "Store code from Caramel. May not work. Not checked by Savvy."

The price you pay is the price at the store's checkout.

## 5. Estimated gap and the meter

A listed price gap is an estimated gap. It is not money you saved.

The meter is a record of listed comparisons. It is not a guarantee of money in your pocket, and it is not a record of a purchase.

## 6. Offer links

Some product links open through upcitemdb.com and may be affiliate links. UPCitemdb, not Savvy, may earn a commission. This does not change the price you pay. Savvy has no affiliate deals of its own.

Prices may differ in store or online.

## 7. Third-party sites, data sources, and names

If you follow a link or use a coupon, that store's or site's own terms and privacy policy apply. We are not responsible for third-party sites, products, or services.

When you tap a link in Savvy, such as an offer, a price report, or a source or license credit, it opens in your browser. That site receives your IP address and standard browser data under its own privacy policy. Savvy does not receive what you do there.

Product names and photos may include data from [Open Food Facts](https://openfoodfacts.org), available under the [Open Database License](https://opendatacommons.org/licenses/odbl/1-0/). Photos are [CC BY-SA](https://creativecommons.org/licenses/by-sa/4.0/). Open Food Facts does not guarantee accuracy.

Last-seen prices come from UPCitemdb and from [Open Prices](https://prices.openfoodfacts.org) shopper reports, and are provided as-is. Shopper reports are in-store prices someone photographed. Your store may differ. Contains information from Open Prices (prices.openfoodfacts.org), made available here under the Open Database License (ODbL): https://opendatacommons.org/licenses/odbl/1-0/

Coupon codes come from Caramel and may not work.

Store names and logos are trademarks of their owners. Listing a store, price, or code is not an endorsement, sponsorship, or partnership.

## 8. Acceptable use

You agree not to:

- Use Savvy if you are under 13
- Give a false age or false account information
- Try to break, overload, or probe the app or our providers
- Scrape, resell, or misuse data from the app
- Use the app for anything illegal
- Share your password, or let others use your account, in a way that violates these Terms

We may limit the number of lookups per account, device, or network address. For a signed-in account, those limits are 30 lookups per minute and 300 per day, and a separate 30 and 300 for coupon checks. We may apply tighter limits when you are not signed in, and a daily cap for the service as a whole. We may refuse or delay a lookup that exceeds a limit. We may change these limits.

We may suspend or close an account for abuse or for a violation of these Terms.

## 9. Privacy

Our Privacy Policy (version 2026-11-29) explains what we collect and how we use it. You agree to that policy when you create an account.

When you agree at sign-up, we store `terms_version`, `privacy_version`, and `agreed_at`. The version string is the effective date of each document, in YYYY-MM-DD form. For these Terms, that version is 2026-11-29.

We use your email to operate your account and to send only authentication mail (verification and password reset). We do not send marketing email.

## 10. Deleting your account

You can delete your account in the app. That deletes your Supabase login and profile, plus the on-device comparison ledger, lookup cache, Face ID setting, and session, and signs you out. It also deletes that account's lookup and coupon rate-limit rows, and that account's wrong-item reports, right away. Keyed IP-hash counters and shared signed-out rate-limit rows expire through the regular purge, as described in the Privacy Policy.

If an under-13 block flag is on the device, it stays on the iPhone so an underage person cannot immediately try to sign up again.

You may also email [bundyryan011@gmail.com](mailto:bundyryan011@gmail.com) to ask us to delete your account.

## 11. Disclaimers

Savvy is provided "as is" and "as available." To the fullest extent the law allows, we disclaim warranties of merchantability, fitness for a particular purpose, and non-infringement.

We do not warrant that prices, product data, photos, coupon codes, or estimated gaps are accurate, complete, or still available, or that the app will be uninterrupted or error-free.

Third-party data is provided as-is by those sources.

Some states do not allow certain warranty disclaimers. In those states, those disclaimers do not apply to you to the extent they cannot be waived.

## 12. Limitation of liability

To the extent the laws of the State of Colorado allow, we are not liable for stale or wrong prices, failed coupon codes, downtime, lost data, or third-party content, or for indirect, incidental, special, consequential, or punitive damages, or for lost profits.

If we are found liable, our total liability is limited to the amount you paid us for Savvy in the 12 months before the claim, or $0 if you paid us nothing.

We do not limit liability for fraud, or for any liability that the law does not allow us to limit. Some states do not allow certain limitations. In those states, those limitations do not apply to you. These Terms do not waive any consumer right that cannot be waived under applicable law.

## 13. Termination

You may stop using Savvy at any time and delete your account.

We may suspend or close your account, or stop offering the app, if you violate these Terms, if the account is abused, or if we discontinue the service.

The sections on disclaimers, limitation of liability, and governing law remain in effect after termination.

## 14. Changes to these Terms

The effective date and version of these Terms is 2026-11-29, shown at the top.

We will post updated Terms in the app and change the effective date and version at the top. For material changes, we will give notice in the app or by email, and we may ask you to agree again before you keep using your account. A new agreement is stored as a new `terms_version` (the new effective date) and `agreed_at`.

## 15. Governing law and disputes

These Terms are governed by the laws of the State of Colorado, without limiting any consumer rights that the law does not allow us to waive.

If you have a dispute, email us first at [bundyryan011@gmail.com](mailto:bundyryan011@gmail.com) so we can try to resolve it informally.

If we cannot, you or we may use small-claims court if the rules allow, or state or federal courts located in Colorado.

These Terms do not require arbitration. They do not waive any consumer right that cannot be waived under applicable law.

## 16. Accessibility

Savvy is an iPhone app. It supports iOS VoiceOver labels and Reduce Motion. You can enlarge text with iOS Dynamic Type, up to 2 times the default size. Text wraps instead of shrinking. We have not yet completed a VoiceOver check on a real iPhone. If you find a barrier, email [bundyryan011@gmail.com](mailto:bundyryan011@gmail.com).

## 17. Apple

These Terms are between you and Ryan Bundy, not Apple. Apple is not responsible for the app or its content, and has no obligation to provide support. If the app fails to meet a warranty, you may notify Apple, and Apple may refund any purchase price you paid for the app. To the maximum extent the law allows, Apple has no other warranty obligation. Apple is not responsible for claims about the app, including product-liability, legal-compliance, or consumer-protection claims, or for third-party intellectual-property claims. Apple and its subsidiaries are third-party beneficiaries of this section and may enforce it. You must also follow any applicable third-party terms when using the app.

We are not affiliated with, sponsored by, or endorsed by Apple.

## 18. Contact

Savvy, operated by Ryan Bundy

[bundyryan011@gmail.com](mailto:bundyryan011@gmail.com)
