# Gogo Company Dropshipping — Zero-Budget Launch Plan

Last reviewed: 2026-12-20

## Owner decision
- Store model: general store plus best-seller collections.
- Initial budget: ₹0.
- No inventory, no paid ecommerce subscription, and supplier-direct fulfilment.
- Preserve GitHub Pages and the existing GoGo Central Backend. Do not provision paid infrastructure.

## Supplier verification

### Bhunel — best zero-upfront COD pilot, not fully automatic
Its public pages advertise free signup, a free hosted branded store, COD/prepaid checkout, supplier packing and dispatch, tracking, NDR/RTO handling, and no wallet recharge for COD orders. However, the seller must confirm each order before dispatch. KYC with PAN, Aadhaar and bank details is required. The hosted storefront is on a Bhunel subdomain, not gogocompany.in. Prepaid settlement/wallet details must be checked after signup.
Official pages: https://bhunel.com/ ; https://bhunel.com/free-online-store ; https://bhunel.com/dropshipping-suppliers-india

### Dropzo — automation candidate, not verified as ₹0 cashflow
Dropzo advertises automated order routing, COD and no setup fee. Its shipping policy says shipping charges are debited from the seller wallet at label generation; COD and RTO charges also apply, and forward shipping is not refunded for RTO. Do not select until it confirms a no-wallet COD flow, rate card, settlement schedule and API/webhook access in writing.
Official pages: https://dropzo.co/ ; https://dropzo.co/shipping-policy

### Bharat Dropship — promising Shopify sync, needs independent verification
Its site advertises a free dropshipper plan, Shopify import/sync, managed logistics and wallet payouts after the product return window. API access/custom webhooks are described under Enterprise. The Shopify App Store listing showed zero reviews when checked. Free install does not mean zero fulfilment/RTO costs.
Official pages: https://www.bharatdropship.com/ ; https://apps.shopify.com/bharat-dropship

### ShopNx — free storefront, manual supplier handoff
ShopNx advertises no monthly fee, CSV catalogue import, COD confirmation and Telegram alerts, but explicitly says it does not connect to a supplier or place supplier orders automatically.
Official page: https://shopnx.in/solutions/dropshipping

## Conclusion
No candidate is yet verified to provide all of the following together at ₹0: custom GoGo-domain storefront, supplier catalogue/stock/price sync, automatic order routing, no wallet float or RTO exposure, COD/prepaid settlement, and free API/webhooks. Do not advertise full automation or zero operating cost until the supplier confirms the terms in writing.

## Rollout

### Phase 0 — owner account and commercial verification
The owner must create the supplier account and complete identity/bank KYC directly. Obtain written confirmation of legal identity, support contacts, product authenticity, GST invoice, dispatch SLA, serviceable pincodes, COD remittance, RTO/reverse shipping, damaged/defective returns, refund timelines, payout holds and data processing. Select 5–10 low-risk, non-regulated products only after landed-cost and return-risk review.

### Phase 1 — zero-cost pilot
If the owner accepts one manual confirmation step per order, test Bhunel COD using its free branded store. Link from GoGo only after the real store URL and policies are supplied. No purchases or paid tests are initiated by this plan.

### Phase 2 — GoGo-owned storefront and automation
Only after a supported API/webhook contract and written commercial terms exist:
- Build the /store/ route in the existing GoGo website architecture on a feature branch.
- Keep supplier credentials server-side; never expose tokens in GitHub Pages/browser JavaScript.
- Use GoGo Central Backend/PostgreSQL for order state, idempotency, supplier event ingestion, audit trail and profit reporting.
- Add authenticated supplier adapters, signed webhook verification, retry handling, duplicate-event protection and stock/price sync.
- Do not add migrations or production endpoints until the supplier API and order lifecycle are confirmed.
- Approve payment gateway integration only after fees, settlement and refund flows are known.

## Launch gates
- [ ] Supplier legal identity and support contact verified.
- [ ] Written rate card and landed cost for each SKU.
- [ ] GST invoice and tax responsibility confirmed.
- [ ] COD settlement and prepaid payment flow tested.
- [ ] RTO, reverse shipping, damaged-item and refund costs confirmed.
- [ ] Product authenticity, warranty and compliance checked.
- [ ] Customer data retention and processor terms reviewed.
- [ ] One end-to-end order tested with tracking and payout reconciliation.
- [ ] Shipping, cancellation, returns/refunds, privacy and contact policies published.
- [ ] No API secret or customer PII exposed in the public site.

## Current blocker
The owner must create the supplier account and complete KYC personally. ChatGPT/GitHub cannot complete PAN/Aadhaar/bank verification or accept commercial/legal terms on the owner's behalf. Next input: the real Bhunel store/account status or written supplier API/rate-card response.