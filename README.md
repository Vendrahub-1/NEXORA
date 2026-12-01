# NEXORA
NEXORA THE WORLD IN ONE PLACE HOME · FASHION · TECHNOLOGY · LIFESTYLE NEXORA Marketplace
MASTER PROJECT PROMPT: NEXORA GLOBAL MARKETPLACE

Complete Full-Stack E-Commerce Platform – Design, Engineering, Integration, Testing and Production Deployment

1. PROJECT MISSION

Build NEXORA, a completely independent, international, multi-category e-commerce marketplace from scratch.

NEXORA must be a fully functional commercial shopping platform, not a static website, UI prototype, template, or demonstration.

The objective is to create a production-grade global shopping platform where customers from supported countries can discover, request, purchase, pay for, track and receive products.

The entire system must consist of:

1. Customer-facing shopping website.
2. Separate administrator website and dashboard.
3. Secure backend infrastructure.
4. Supabase database and authentication.
5. CJdropshipping supplier integration.
6. Product discovery, sourcing and import system.
7. Global payment processing.
8. International currency and exchange-rate management.
9. International shipping and delivery management.
10. Order management and fulfilment.
11. AI-powered shopping assistant.
12. Notification and communication system.
13. Returns, refunds and customer support.
14. Financial reporting and reconciliation.
15. Security, monitoring, automated testing and production deployment.

Non-negotiable business rules:

- NEXORA is an entirely separate project from VendraHub.
- Do not reuse VendraHub's repository, database, credentials, infrastructure or application code as a dependency.
- CJdropshipping must be the only external product sourcing and supplier fulfilment provider.
- Do not connect competing dropshipping suppliers.
- All eight shopping departments must be implemented before the initial launch.
- Support Nigeria and other countries where the supplier and payment infrastructure can actually operate.
- Do not invent supplier products, stock, shipping options, prices, payment confirmations or tracking information.
- Do not deploy unfinished features disguised as completed features.

---

2. TECHNOLOGY STACK AND INFRASTRUCTURE

Build the application using a maintainable, secure, scalable full-stack architecture.

Frontend

- Next.js with TypeScript.
- React.
- Responsive CSS and a consistent component system.
- Accessible, mobile-first interface.
- Server-side rendering and optimized product pages.
- Progressive Web App support.

Backend

- Supabase.
- PostgreSQL database.
- Supabase Authentication.
- Supabase Row Level Security.
- Supabase Edge Functions where appropriate.
- Secure server-side API routes.
- Webhook processing.
- Background synchronization jobs.

Hosting and deployment

- Cloudflare Workers.
- Cloudflare routing and security.
- Cloudflare R2 for suitable image and file storage.
- Cloudflare caching and CDN.
- Cloudflare environment secrets.
- Production and preview environments.

Do not use Vercel as a hosting or deployment dependency.

Development and repository

- Independent GitHub repository.
- Main production branch.
- Feature branches and pull requests.
- Automated CI/CD.
- TypeScript validation.
- ESLint.
- Production build checks.
- Dependency security audits.
- CodeQL or equivalent security analysis.
- Automated end-to-end tests.

Architecture separation

Create independent deployment targets:

1. Customer application.
2. Administrator application.
3. Backend services and API.
4. Supplier integration services.
5. Notification and scheduled processing services.

Use a shared, versioned API contract where appropriate.

The customer and admin interfaces must have separate URLs and authentication boundaries. Never expose administrator navigation or administrative operations to customers.

Keep the domain configuration deferred until the platform is operational. Initially use verified Cloudflare deployment URLs.

---

3. COMPLETE PRODUCT CATALOGUE

Build eight major departments, each with dedicated category pages, filters, product collections and product detail layouts.

Department 1: Kitchen and dining

- Cooking pots.
- Frying pans.
- Cooking utensils.
- Cutlery.
- Plates and bowls.
- Cups and glasses.
- Dinner sets.
- Blenders.
- Mixers.
- Food processors.
- Storage containers.
- Kitchen organizers.
- Kitchen cleaning equipment.
- Other kitchen appliances.

Department 2: Home, furniture and living

- Sofas.
- Chairs.
- Tables.
- Beds.
- Mattresses.
- Wardrobes.
- Cabinets.
- Curtains.
- Carpets.
- Rugs.
- Decorative products.
- Lighting.
- Bathroom accessories.
- Bedroom accessories.
- Home improvement.

Department 3: Fashion and clothing

- Men's fashion.
- Women's fashion.
- Children's fashion.
- Shirts.
- Trousers.
- Dresses.
- Jackets.
- Shoes.
- Sneakers.
- Sandals.
- Handbags.
- Backpacks.
- Watches.
- Jewellery.
- Sunglasses.
- Belts.
- Fashion accessories.

Department 4: Phones and accessories

- Apple iPhone.
- Samsung.
- Android smartphones.
- Other verified phone brands.
- Phone cases.
- Screen protectors.
- Chargers.
- Power banks.
- Headphones.
- Earbuds.
- Phone accessories.

Department 5: Computers and laptops

- Apple MacBook.
- HP.
- Dell.
- Lenovo.
- ASUS.
- Acer.
- Desktop computers.
- Tablets.
- Computer accessories.
- Keyboards.
- Mice.
- Storage devices.
- Networking accessories.

Department 6: Television and entertainment

- Smart TVs.
- LED TVs.
- OLED TVs.
- QLED TVs.
- Projectors.
- Speakers.
- Soundbars.
- Home theatre systems.
- Gaming accessories.
- Entertainment equipment.

Department 7: Home appliances

- Refrigerators.
- Washing machines.
- Fans.
- Air conditioners.
- Vacuum cleaners.
- Irons.
- Microwaves.
- Freezers.
- Electrical appliances.
- Other household equipment.

Department 8: Beauty and personal care

- Hair dryers.
- Hair styling tools.
- Grooming equipment.
- Skincare accessories.
- Beauty accessories.
- Personal care equipment.
- Approved cosmetic products.

All departments must be implemented even if some categories initially have limited verified supplier inventory.

Do not publish empty or fabricated products simply to make categories appear populated.

---

4. CUSTOMER WEBSITE – COMPLETE STRUCTURE

Create a premium, modern international shopping interface.

The design should be comparable in usability and quality to established global e-commerce platforms.

Customer homepage

Include:

1. NEXORA logo.
2. Country and region selector.
3. Currency indicator.
4. Search bar.
5. Account access.
6. Wishlist.
7. Cart.
8. Notification button.
9. Main promotional banner.
10. Eight department shortcuts.
11. Featured products.
12. Trending products.
13. Best sellers.
14. New arrivals.
15. Recommended products.
16. Special offers.
17. Recently viewed products.
18. Shopping benefits.
19. Customer support access.
20. Complete footer.

The homepage must adapt to the customer's country, currency and supported delivery destinations.

Customer navigation

Primary navigation:

- Home.
- Categories.
- Wishlist.
- Orders.
- Account.

Secondary navigation and account links should be accessible through the appropriate menu.

Do not create unnecessary duplicate navigation or separate administrator links.

Customer account

Create:

- Registration.
- Login.
- Password recovery.
- Email verification where required.
- Secure session management.
- Profile information.
- Phone number.
- Address book.
- Country and region.
- Preferred currency.
- Language preference.
- Saved delivery addresses.
- Order history.
- Return requests.
- Wishlist.
- Notification preferences.
- Logout.

Customer product browsing

Provide:

- Product search.
- Search suggestions.
- Category filtering.
- Brand filtering.
- Price filtering.
- Product condition filtering.
- Availability filtering.
- Rating filtering.
- Sorting.
- Pagination or infinite loading.
- Recently viewed products.
- Related products.

Search must use actual products in the database and supplier catalogue.

Product details screen

Every product detail page must include:

- Product name.
- Product description.
- Product images.
- Product videos when available.
- Supplier reference.
- Brand.
- Category.
- Product specifications.
- Available colours.
- Sizes.
- Variants.
- Condition.
- Selling price.
- Currency.
- Stock availability.
- Shipping availability.
- Estimated delivery.
- Return policy.
- Reviews.
- Quantity selector.
- Add to wishlist.
- Add to cart.
- Buy now.
- Share product.

Product condition must distinguish:

- Brand new.
- Refurbished.
- Fairly used.

Never classify an item as new when its actual condition is used.

Fairly used electronics must only be published after the actual supplier and product condition have been verified. If CJ cannot provide a verified item, do not invent availability or connect another supplier.

---

5. GLOBAL COUNTRY, REGION AND CURRENCY ENGINE

This is a core business requirement.

NEXORA must automatically determine the appropriate shopping country and display currency.

Country selection

On first visit:

1. Detect the customer's approximate country using a privacy-conscious location method.
2. Display a country confirmation prompt.
3. Allow manual country selection.
4. Allow manual region or state selection.
5. Save the customer's preference.
6. Recalculate the shopping currency.
7. Check whether delivery is available to the destination.

The customer must be able to change the country at any time.

Do not rely exclusively on IP geolocation. Customers must be able to correct it.

Currency examples

Customer location| Shopping currency
United States| USD ($)
Nigeria| NGN (₦)
United Kingdom| GBP (£)
European supported countries| EUR (€)
Canada| CAD ($)
Australia| AUD ($)
Ghana| GHS (GH₵)
South Africa| ZAR (R)

Support additional ISO 4217 currencies as payment and exchange-rate providers permit.

Currency engine

Build a centralized currency service.

Responsibilities:

- Obtain current exchange rates from a legitimate rate provider.
- Store the exchange-rate source.
- Store the rate timestamp.
- Update rates automatically.
- Allow manual administrator rate overrides.
- Define conversion margins where legally and commercially appropriate.
- Convert product prices.
- Convert shipping costs.
- Convert checkout totals.
- Convert refund calculations.
- Maintain transaction currency records.
- Handle rounding correctly.

The original product and supplier costs must remain preserved in their source currencies.

Customer-facing currency rules

If a customer selects the United States, display USD prices throughout the shopping experience.

If a customer selects Nigeria, display NGN prices.

If a customer selects the United Kingdom, display GBP prices.

The currency must remain consistent across:

- Product listings.
- Product detail pages.
- Cart.
- Checkout.
- Payment summary.
- Order confirmation.
- Customer order history.

Display the actual currency that will be charged before payment.

Do not use approximate converted prices as if they were guaranteed payment amounts.

Administrator currency dashboard

The administrator must have a complete currency management section.

Include:

- Supported currencies.
- Exchange rates.
- Rate sources.
- Last update.
- Manual conversion.
- Conversion history.
- Rate adjustment settings.
- Currency activation and deactivation.
- Currency rounding rules.
- Reporting currency.

Nigerian financial reporting

NGN must be available as the default management reporting currency.

The administrator must be able to convert:

- USD revenue to NGN.
- GBP revenue to NGN.
- EUR revenue to NGN.
- CAD revenue to NGN.
- Other supported currencies to NGN.

The conversion system must support:

1. Original transaction amount.
2. Original transaction currency.
3. Exchange rate at transaction time.
4. NGN equivalent.
5. Conversion timestamp.
6. Realized exchange gain or loss where applicable.

Do not overwrite original financial transaction amounts.

Wallet architecture

Build a secure internal customer wallet only if the necessary legal, payment-provider and regulatory requirements are satisfied.

The administrator may have a separate business settlement and reporting ledger.

A wallet must never be treated as an ordinary display balance without actual supporting funds and transaction records.

All wallet credits, debits, refunds and transfers must be ledger-based and auditable.

Do not allow arbitrary administrator balance editing.

---

6. CJDROPSHIPPING – COMPLETE SUPPLIER INTEGRATION

CJdropshipping must be the only external supplier and fulfilment provider.

Create a dedicated supplier integration service.

Supplier connection

Implement:

- CJ API authentication.
- Secure credential storage.
- Access-token management.
- Token renewal where supported.
- API error handling.
- Request logging.
- Rate-limit handling.
- Retry mechanisms.
- Webhook handling where supported.
- Supplier connection monitoring.

Never expose CJ API secrets in browser code.

Actual supplier product discovery

The administrator must have a dedicated section called:

CJ Product Sourcing

This is where the administrator requests and discovers real supplier products.

The workflow:

1. Administrator opens CJ Product Sourcing.
2. Searches for a product.
3. Selects a category.
4. Enters a keyword.
5. Selects a destination country.
6. Requests actual matching products from CJ.
7. The backend calls the CJ product search API.
8. Display the actual returned products.
9. Display images, product specifications and variants.
10. Display actual supplier prices.
11. Display available stock where provided.
12. Display warehouse information where available.
13. Request shipping options.
14. Calculate expected landed cost.
15. Select the product.
16. Set the NEXORA selling price.
17. Save the product as a draft.
18. Review it.
19. Approve and publish it.

Never use fabricated supplier responses.

Supplier product management

Create these product states:

- Discovered.
- Imported.
- Draft.
- Under review.
- Approved.
- Published.
- Unavailable.
- Out of stock.
- Archived.

Each imported product must retain:

- CJ product ID.
- CJ variant ID.
- Product name.
- Supplier product URL or reference.
- Product images.
- Supplier price.
- Variant information.
- Warehouse information.
- Shipping eligibility.
- Inventory status.
- Last synchronization time.

Product synchronization

Build automated synchronization for:

- Product details.
- Variant availability.
- Supplier prices.
- Inventory.
- Product status.
- Shipping eligibility.

If a supplier product becomes unavailable, automatically prevent new purchases until the issue is resolved.

If the supplier changes its price, recalculate the selling price and check minimum profitability before accepting new orders.

Product sourcing requests

Allow administrators to create a sourcing request when a product is not immediately available in the catalogue.

Include:

- Product name.
- Brand.
- Product specifications.
- Requested condition.
- Destination country.
- Quantity.
- Reference image.
- Supplier search status.
- Administrator notes.
- Final sourcing result.

Search CJ first. Do not silently send requests to another supplier.

---

7. SHIPPING AND DELIVERY ENGINE

Build a complete international shipping module.

Every product must have a destination-specific shipping eligibility check.

Shipping process

1. Customer selects a product.
2. Customer selects a delivery country.
3. Customer enters a delivery postcode or region where applicable.
4. Backend checks the CJ product and available warehouse.
5. Backend requests valid shipping methods.
6. Calculate shipping cost.
7. Retrieve estimated delivery information.
8. Display available shipping choices.
9. Customer selects a shipping method.
10. Save the shipping quotation and its validity.
11. Confirm the quotation again before fulfilment.

Shipping dashboard

The admin must see:

- Order number.
- CJ order reference.
- Customer country.
- Delivery address.
- Supplier warehouse.
- Shipping method.
- Shipping price.
- Shipment status.
- Tracking number.
- Tracking link.
- Estimated delivery.
- Fulfilment errors.

Shipping statuses

- Awaiting fulfilment.
- Supplier submission pending.
- Supplier accepted.
- Processing.
- Packed.
- Shipped.
- In transit.
- Customs processing.
- Out for delivery.
- Delivered.
- Delayed.
- Failed.
- Returned.

Use actual carrier tracking data where available.

Do not manufacture tracking numbers or mark an order delivered without evidence.

International shipping restrictions

Check:

- Destination availability.
- Product restrictions.
- Battery restrictions.
- Electrical regulations.
- Customs restrictions.
- Import taxes.
- Shipping exclusions.
- Warehouse-specific limitations.

Show customers applicable import duties and other charges clearly.

---

8. CART AND CHECKOUT ENGINE

Build a reliable, secure checkout system.

Cart

Include:

- Add to cart.
- Remove product.
- Change quantity.
- Change variant.
- Update currency.
- Recalculate subtotal.
- Shipping calculation.
- Discount codes.
- Cart persistence.
- Stock revalidation.

Checkout screens

Screen 1: Customer information.

Screen 2: Delivery address.

Screen 3: Shipping method.

Screen 4: Order summary.

Screen 5: Payment selection.

Screen 6: Payment processing.

Screen 7: Confirmation.

Checkout calculation

Calculate:

- Product subtotal.
- Product discounts.
- Shipping.
- Taxes where applicable.
- Other disclosed charges.
- Final payment amount.

Never trust a price supplied by the browser.

Recalculate prices, availability, shipping and payment totals on the server immediately before payment.

Payment providers

Build a modular payment gateway architecture.

Prepare integrations for:

- Paystack.
- Flutterwave.
- PayPal.
- Other approved card payment providers where needed.

Do not assume every provider supports every country, currency or payment method.

Use the payment provider's actual supported-country and settlement capabilities.

Payment verification

A successful checkout requires:

1. Payment initiation.
2. Provider response.
3. Server-side payment verification.
4. Verified transaction reference.
5. Amount verification.
6. Currency verification.
7. Order payment status update.
8. Customer confirmation.
9. Financial ledger entry.

Never mark an order paid based solely on a browser redirect.

Prevent duplicate payment processing using idempotency keys and transaction references.

---

9. COMPLETE ORDER MANAGEMENT

Create a centralized order management engine.

Order lifecycle

- Cart created.
- Checkout initiated.
- Payment pending.
- Payment confirmed.
- Awaiting fulfilment.
- Admin review if required.
- CJ order submitted.
- CJ order accepted.
- Supplier processing.
- Shipped.
- In transit.
- Delivered.
- Completed.

Additional states:

- Payment failed.
- Cancelled.
- Refund requested.
- Refund approved.
- Refund completed.
- Supplier rejected.
- Fulfilment failed.
- Returned.

Order records

Every order must have:

- Unique NEXORA order number.
- Customer ID.
- Product references.
- Variant references.
- Product condition.
- Quantity.
- Original item prices.
- Transaction currency.
- Shipping details.
- Payment reference.
- Supplier order reference.
- Tracking reference.
- Financial breakdown.
- Order history.
- Timestamps.

Customer order tracking

Create a dedicated order tracking page.

Customers must see:

- Order number.
- Products ordered.
- Payment status.
- Fulfilment status.
- Shipping status.
- Tracking number.
- Estimated delivery.
- Delivery history.
- Support options.

The customer must be able to open a specific order to view the complete timeline.

---

10. RETURNS, REFUNDS AND CUSTOMER PROTECTION

Build a returns and refunds management system.

Customer functions:

- Request return.
- Request refund.
- Select reason.
- Upload supporting images.
- Describe the problem.
- View request status.
- Receive administrator responses.

Administrator functions:

- Review return request.
- Approve or reject.
- Request additional information.
- Record supplier communication.
- Calculate refundable amount.
- Process refund through the original payment method where supported.
- Update order status.
- Maintain an audit trail.

All return and refund policies must be visible before checkout.

Do not promise a return or warranty that the supplier cannot honour.

---

11. COMPLETE ADMINISTRATOR DASHBOARD

Build a separate administrator website.

The admin interface must be a professional operational control centre.

Main dashboard

Show:

- Total sales.
- Total orders.
- Pending payments.
- Paid orders.
- Orders awaiting fulfilment.
- Shipped orders.
- Delivered orders.
- Refund requests.
- Gross revenue.
- Net profit.
- Supplier costs.
- Shipping expenses.
- Payment fees.
- Currency exposure.
- Low-stock alerts.
- Supplier connection status.
- Payment gateway status.
- Recent activities.

Admin sections

1. Overview.
2. Products.
3. Product categories.
4. CJ Product Sourcing.
5. Supplier connection.
6. Inventory.
7. Orders.
8. Fulfilment.
9. Shipping.
10. Customers.
11. Payments.
12. Financial reconciliation.
13. Currency management.
14. Business ledger.
15. Returns and refunds.
16. Promotions.
17. Reviews.
18. Notifications.
19. AI assistant.
20. Analytics and reports.
21. Staff and permissions.
22. Main settings.
23. Security and audit logs.

Product management

Admin must be able to:

- Search products.
- Request actual products from CJ.
- Import products.
- Edit product descriptions.
- Edit images.
- Manage variants.
- Change prices.
- Set product margins.
- Approve products.
- Publish products.
- Unpublish products.
- Archive products.
- View supplier stock.
- View supplier costs.

Never let manual admin edits overwrite supplier identity or invent stock.

Staff permissions

Create role-based access:

- Super administrator.
- Product manager.
- Order manager.
- Finance manager.
- Customer support.
- Read-only analyst.

Sensitive operations must require appropriate permissions.

---

12. FINANCIAL MANAGEMENT AND RECONCILIATION

Build a dedicated finance dashboard.

Display:

- Sales by country.
- Sales by currency.
- Supplier costs.
- Shipping costs.
- Payment fees.
- Taxes.
- Refunds.
- Gross profit.
- Net profit.
- Settlement amounts.
- Currency conversion.
- Exchange-rate differences.

Financial reconciliation

Reconcile three separate records:

1. NEXORA customer payment.
2. CJ supplier order and payment.
3. Payment provider settlement.

Each transaction must be traceable.

The system must detect:

- Missing supplier payment.
- Missing customer payment.
- Incorrect amount.
- Currency mismatch.
- Duplicate transaction.
- Failed settlement.
- Unmatched refund.
- Supplier order rejection.

Never record supplier payment as complete without verification.

Nigerian admin reporting

All foreign currency sales must be viewable in their original currencies and in NGN reporting equivalents.

Allow date-range filters, country filters and downloadable reports.

Preserve original transaction amounts permanently.

---

13. AI SHOPPING ASSISTANT

Create a dedicated AI shopping assistant available on the customer website.

It must be an actual connected assistant, not a decorative chat icon.

Customer AI capabilities

The assistant should:

- Understand customer shopping requests.
- Recommend actual NEXORA products.
- Search the live product catalogue.
- Compare products.
- Explain product specifications.
- Explain differences between new and fairly used products.
- Answer delivery questions using verified shipping information.
- Explain checkout procedures.
- Help customers find categories.
- Help customers track their orders after authentication.
- Explain return policies.
- Direct customers to the correct product page.
- Add products to a cart only after explicit customer approval.

Example

Customer: "I need a laptop for office work under $500."

AI assistant:

1. Understands the customer's budget.
2. Checks their selected currency.
3. Searches actual published inventory.
4. Filters products within budget.
5. Checks destination eligibility.
6. Returns actual matching products.
7. Explains the specifications.
8. Offers links to product details.

Never invent a product, discount, stock quantity, shipping time or price.

AI navigation and redirect system

The AI must be able to direct customers to the appropriate internal page.

Examples:

- "Show me iPhones" → Phones category.
- "I want kitchen utensils" → Kitchen department.
- "Where is my order?" → Authenticated order tracking.
- "Show me my wishlist" → Wishlist.
- "I want to pay" → Checkout.

Use safe, validated internal routes.

The AI must not redirect users to arbitrary external payment pages or unknown websites.

Admin AI assistant

Create a separate AI assistant inside the administrator dashboard.

It can:

- Summarize sales.
- Identify low-stock products.
- Explain failed orders.
- Search supplier products.
- Analyze profitability.
- Summarize shipping delays.
- Identify reconciliation problems.
- Generate reports.
- Suggest product pricing.
- Explain dashboard alerts.

All financial or operational actions must require appropriate administrator approval.

AI must not independently issue refunds, change bank details, alter payment credentials or approve high-risk financial actions.

---

14. NOTIFICATION AND COMMUNICATION SYSTEM

Create a centralized notification engine.

Customer notifications

Support:

- Registration confirmation.
- Login security alerts.
- Order confirmation.
- Payment confirmation.
- Payment failure.
- Shipping confirmation.
- Tracking updates.
- Delivery confirmation.
- Refund updates.
- Return updates.
- Promotions where consent is provided.

Channels:

- In-app notifications.
- Email.
- SMS where an approved provider is configured.
- Push notifications where supported.

Admin notifications

Notify administrators when:

- A new order arrives.
- Payment fails.
- Supplier connection fails.
- Product stock changes.
- A product becomes unavailable.
- Shipping is delayed.
- A customer requests a refund.
- Reconciliation fails.
- A webhook fails.
- Security activity requires attention.

Notification management

Build:

- Notification templates.
- Delivery status.
- Retry mechanisms.
- User preferences.
- Read/unread status.
- Delivery logs.
- Failure reporting.

Do not report a notification as delivered unless the provider confirms delivery.

---

15. MAIN SETTINGS AND CONFIGURATION

Build a comprehensive administrator settings area.

Business settings

- Business name.
- Logo.
- App icon.
- Contact information.
- Support details.
- Business address.
- Legal information.

Country settings

- Supported countries.
- Supported regions.
- Delivery availability.
- Country restrictions.
- Country-specific policies.

Currency settings

- Default reporting currency.
- Customer currency rules.
- Exchange-rate provider.
- Manual conversion overrides.
- Rate refresh schedule.

Supplier settings

- CJ API credentials.
- Connection status.
- Synchronization settings.
- Product import rules.
- Order approval settings.
- Supplier order limits.

Payment settings

- Payment gateway activation.
- Supported currencies.
- Payment verification.
- Refund configuration.
- Webhook health.

Shipping settings

- Supported shipping destinations.
- Shipping methods.
- Estimated delivery.
- Tracking settings.
- Shipping exclusions.

Security settings

- Administrator MFA.
- Session management.
- Staff permissions.
- Login history.
- Audit logs.
- API security.

Appearance settings

- Logo.
- Colours.
- Homepage banners.
- Navigation.
- Product display settings.
- Promotional content.

All sensitive settings must be validated and protected.

---

16. UI/UX DESIGN SYSTEM – EXACT SCREEN REQUIREMENTS

Create a unified premium design system.

Design direction

- Modern international marketplace.
- Premium retail appearance.
- Clean typography.
- Consistent spacing.
- High-quality product photography.
- Clear pricing.
- Accessible colour contrast.
- Mobile-first layouts.
- Consistent button styles.
- Responsive cards.
- Smooth but restrained transitions.
- Professional loading and error states.

Do not create a different visual language for every page.

Customer screens

Design and implement the following screens individually:

1. Welcome and country selection.
2. Homepage.
3. Main category directory.
4. Kitchen department.
5. Home and furniture department.
6. Fashion department.
7. Phones department.
8. Computers department.
9. Television department.
10. Home appliances department.
11. Beauty department.
12. Search results.
13. Product details.
14. Product comparison.
15. Wishlist.
16. Shopping cart.
17. Checkout information.
18. Delivery address.
19. Shipping method selection.
20. Payment selection.
21. Payment processing.
22. Order confirmation.
23. Order history.
24. Order details.
25. Order tracking.
26. Customer profile.
27. Address management.
28. Notification centre.
29. Return/refund request.
30. Customer support.
31. AI shopping assistant.
32. Login.
33. Registration.
34. Password recovery.
35. Privacy policy.
36. Terms and conditions.
37. Shipping policy.
38. Return policy.
39. Error and unavailable-product pages.

Administrator screens

Design and implement:

1. Admin login.
2. MFA verification.
3. Dashboard overview.
4. Sales analytics.
5. Product catalogue.
6. Add product.
7. Edit product.
8. Product approval.
9. Category management.
10. CJ supplier connection.
11. CJ product sourcing.
12. Supplier product search.
13. Supplier product details.
14. Product import review.
15. Inventory management.
16. Orders list.
17. Order details.
18. Fulfilment management.
19. Shipping management.
20. Tracking management.
21. Customer management.
22. Payment management.
23. Financial reconciliation.
24. Currency management.
25. NGN reporting dashboard.
26. Business ledger.
27. Returns management.
28. Refund management.
29. Promotions.
30. Customer reviews.
31. Notification management.
32. AI administrator assistant.
33. Analytics and reports.
34. Staff management.
35. Roles and permissions.
36. Main settings.
37. Supplier logs.
38. API health.
39. Webhook monitoring.
40. Security audit logs.

Mobile and desktop requirements

Every screen must be tested at:

- Small mobile.
- Large mobile.
- Tablet.
- Desktop.
- Large desktop.

The admin dashboard must remain usable on mobile, even if some complex management screens are optimized for desktop.

---

17. DATABASE DESIGN

Design a normalized PostgreSQL database.

Required entities include:

- users
- profiles
- user_roles
- permissions
- addresses
- countries
- regions
- currencies
- exchange_rates
- products
- product_categories
- product_images
- product_variants
- product_conditions
- supplier_products
- supplier_variants
- supplier_sync_logs
- inventory
- sourcing_requests
- carts
- cart_items
- wishlists
- wishlist_items
- product_reviews
- orders
- order_items
- order_status_history
- payments
- payment_webhook_events
- payment_settlements
- financial_transactions
- ledger_accounts
- ledger_entries
- shipping_quotes
- shipments
- tracking_events
- return_requests
- refund_transactions
- discounts
- notifications
- notification_preferences
- support_tickets
- ai_conversations
- audit_logs
- system_settings
- webhook_logs

Add appropriate:

- Foreign keys.
- Unique constraints.
- Indexes.
- Check constraints.
- Timestamps.
- Data validation.
- Transaction boundaries.

Use database migrations for every schema change.

Enable Row Level Security on sensitive tables.

Never expose private financial or supplier data to ordinary customers.

Use immutable financial ledger entries and auditable adjustment transactions.

---

18. BACKEND API AND AUTOMATION

Build documented, versioned APIs.

Organize endpoints into:

- Authentication.
- Customers.
- Products.
- Categories.
- Search.
- Cart.
- Checkout.
- Orders.
- Payments.
- Shipping.
- Tracking.
- Returns.
- Refunds.
- Supplier sourcing.
- CJ integration.
- Currency conversion.
- Notifications.
- AI assistant.
- Admin operations.
- Reports.
- Settings.

All endpoints must have:

- Input validation.
- Authorization.
- Appropriate rate limiting.
- Error handling.
- Structured logging.
- Request correlation IDs.
- Safe retries.
- Idempotency where needed.

Implement background jobs for:

- CJ inventory synchronization.
- Product price synchronization.
- Currency-rate updates.
- Shipping updates.
- Tracking synchronization.
- Payment reconciliation.
- Notification retries.
- Abandoned-cart handling.
- Scheduled reporting.

Use reliable job execution with retries and dead-letter handling.

Do not depend on a user's browser remaining open for critical background processing.

---

19. SECURITY AND COMPLIANCE

Implement:

- Secure password handling.
- Administrator MFA.
- Role-based authorization.
- Supabase RLS.
- Secure session handling.
- API input validation.
- CSRF protection where applicable.
- XSS prevention.
- SQL injection prevention.
- Rate limiting.
- Secure file uploads.
- Secret rotation.
- Webhook signature verification.
- Payment verification.
- Audit logging.
- Backup and restoration.
- Dependency scanning.
- Security monitoring.

Never store card numbers or CVV information directly.

Use compliant payment provider tokenization.

Implement privacy, cookie and consent controls appropriate to the countries served.

Review applicable requirements including:

- Nigerian data protection requirements.
- GDPR where applicable.
- Relevant consumer protection rules.
- Payment-provider requirements.
- Applicable tax and import regulations.

Do not claim legal or regulatory compliance without a documented review.

---

20. TESTING AND QUALITY ASSURANCE

Testing must be performed against the actual application and backend.

Frontend tests

- Page rendering.
- Navigation.
- Responsive layouts.
- Product search.
- Product filters.
- Cart updates.
- Checkout validation.
- Account management.
- Order tracking.

Backend tests

- Authentication.
- Authorization.
- Database permissions.
- API validation.
- Order creation.
- Payment verification.
- Webhook processing.
- Supplier integration.
- Currency calculations.
- Shipping calculations.

CJ integration tests

- Authentication.
- Product search.
- Product detail retrieval.
- Product import.
- Variant synchronization.
- Inventory synchronization.
- Shipping quote.
- Supplier order creation.
- Order status.
- Tracking updates.

Financial tests

- USD to NGN conversion.
- GBP to NGN conversion.
- EUR to NGN conversion.
- Payment fee calculations.
- Supplier cost calculations.
- Refund calculations.
- Ledger reconciliation.
- Rounding and precision.

End-to-end tests

Test complete real-world scenarios:

Scenario A: Nigerian customer

1. Select Nigeria.
2. Display NGN.
3. Register.
4. Search for kitchen products.
5. Add products to cart.
6. Enter Nigerian address.
7. Check CJ shipping availability.
8. Select a supported payment method.
9. Pay.
10. Verify the transaction.
11. Submit the order to CJ.
12. Synchronize tracking.
13. Complete delivery.

Scenario B: US customer

1. Select United States.
2. Display USD.
3. Search for a laptop.
4. Compare actual products.
5. Add to cart.
6. Enter US delivery address.
7. Obtain shipping quote.
8. Pay in USD through an eligible payment provider.
9. Verify payment.
10. Submit supplier order.
11. Track shipment.

Scenario C: International customer
Repeat the workflow for another supported country, using its appropriate currency and available shipping options.

Scenario D: Product unavailable

1. Customer opens a product.
2. Supplier inventory reports unavailable.
3. Product becomes unavailable for new purchases.
4. Customer receives a clear message.
5. Administrator receives an alert.

Scenario E: Failed payment

1. Customer initiates checkout.
2. Payment fails.
3. Order is not marked paid.
4. Supplier fulfilment is not initiated.
5. Customer can retry safely.

Scenario F: Refund

1. Customer submits a request.
2. Administrator reviews it.
3. Refund is approved.
4. Payment provider confirms refund.
5. Ledger is updated.
6. Customer is notified.

---

21. PRODUCTION DEPLOYMENT

Deploy through Cloudflare.

Required production environments:

- Customer application.
- Administrator application.
- Backend services.
- Supplier integration services.

Deployment must include:

- Environment-specific secrets.
- Production database.
- Database migrations.
- Secure authentication.
- API configuration.
- Webhook configuration.
- Background jobs.
- Error monitoring.
- Logging.
- Backups.
- Health checks.

Do not put API credentials in source code or commit them to GitHub.

Do not use production payment credentials during development tests.

Use preview and sandbox environments before live operations.

The domain will be connected later, after all application URLs and backend services are working.

---

22. DEFINITION OF 100% PRODUCTION READINESS

Do not declare the project complete merely because:

- The homepage loads.
- The dashboard looks attractive.
- Products appear on the screen.
- API endpoints return HTTP 200.
- The GitHub repository contains code.
- The Cloudflare deployment succeeds.

The project is complete only when all critical workflows work together.

Required acceptance criteria

1. All eight departments work.
2. All required customer screens work.
3. All required administrator screens work.
4. Customer and admin authentication work.
5. Customer and admin access are properly separated.
6. Database migrations are complete.
7. Database permissions are verified.
8. CJ API authentication works.
9. Actual CJ products can be searched.
10. Actual eligible products can be imported.
11. Product synchronization works.
12. Shipping eligibility works.
13. Shipping quotations work.
14. Checkout works.
15. Payment verification works.
16. Currency selection works.
17. NGN financial reporting works.
18. Orders are correctly recorded.
19. Supplier fulfilment works.
20. Tracking updates work.
21. Notifications work.
22. Refund processing works.
23. AI assistant uses actual platform data.
24. Security tests pass.
25. End-to-end tests pass.
26. Production builds pass.
27. Cloudflare deployment is verified.
28. Customer and admin production URLs are healthy.
29. Backup and recovery procedures are tested.
30. No unresolved critical or high-severity production defects remain.

If a required external service cannot be connected because credentials, permissions or commercial eligibility are missing, identify the blocker clearly. Never mark the integration complete based on a mock response.

---

23. EXECUTION RULES FOR THE DEVELOPMENT TEAM OR CODING AGENT

Follow these rules throughout the project:

1. Audit before changing anything.
2. Preserve working components.
3. Work in clearly defined phases.
4. Build complete functionality, not placeholders.
5. Use actual supplier and payment APIs.
6. Verify every integration.
7. Do not invent test results.
8. Do not expose secrets.
9. Do not deploy broken builds.
10. Do not silently disable working functionality.
11. Do not make irreversible changes without approval.
12. Maintain a record of changes.
13. Commit completed work to GitHub.
14. Run tests after every major change.
15. Fix errors before moving to the next dependent phase.
16. Maintain separate customer and administrator applications.
17. Keep all supplier fulfilment exclusively within CJdropshipping.
18. Do not connect VendraHub infrastructure.
19. Keep domain configuration deferred.
20. Report actual completion percentages based on verified requirements.

Execution reporting

After every phase, produce:

- What was implemented.
- Files and services changed.
- Database changes.
- API integrations completed.
- Tests executed.
- Test results.
- Deployment status.
- Outstanding defects.
- External credentials still required.
- Next implementation phase.

Do not report a task as complete without evidence.

---

24. FINAL DELIVERY

At completion, provide:

1. GitHub repository link.
2. Customer website URL.
3. Administrator website URL.
4. Backend health URL.
5. Supabase project information.
6. CJ connection status.
7. Payment integration status.
8. Currency engine status.
9. Shipping integration status.
10. Database migration report.
11. Security report.
12. Test and E2E report.
13. Production deployment report.
14. Remaining limitations, if any.
15. Administrator operating guide.
16. Customer support guide.
17. Recovery and backup instructions.

FINAL DIRECTIVE

Build NEXORA as a complete, independent, international e-commerce business platform.

The final result must allow customers in supported countries to shop in their appropriate currencies, purchase real products, make verified payments, receive order confirmations, track deliveries and obtain support.

The administrator must have full operational control of products, supplier requests, CJ product imports, inventory, orders, shipping, payments, currencies, NGN reporting, financial reconciliation, notifications, customer support, AI assistance and system settings.

The backend must securely connect every component.

The customer frontend, administrator frontend, supplier integration, database, payment infrastructure, currency system and shipping system must function as one coordinated commercial platform.

Build from scratch. Implement every phase. Test every connection. Verify every workflow. Deploy only when the production acceptance criteria have been met.

The objective is a genuinely operational, secure, scalable, production-ready global marketplace—not merely a completed design.
