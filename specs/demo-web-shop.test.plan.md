# Demo Web Shop End-to-End Test Plan

## Application Overview

Live-exploration-based plan for https://demowebshop.tricentis.com/. No PRD/BRD/FRD was present in the workspace, so requirements are inferred from observed UI behavior and standard e-commerce flows. Use isolated browser contexts, disposable data, and the supplied account only for read/login validation. Start every test from a fresh context unless it explicitly describes a state-dependent continuation.

## Test Scenarios

### 1. Authentication and Registration

**Seed:** `tests/seed.spec.ts`

#### 1.1. Login, logout, and login validation

**File:** `tests/auth.spec.ts`

**Steps:**
  1. Open /login. Submit blank Email and Password.
    - expect: Required-field validation appears.
    - expect: The user stays unauthenticated.
  2. Submit malformed or incorrect credentials.
    - expect: Email-format or login-failure validation appears.
    - expect: Password is never echoed.
    - expect: Private account data remains inaccessible.
  3. Log in with athmakuri.sreddy@gmail.com and Sudha@123.
    - expect: The home page loads.
    - expect: Header shows the account email and Log out.
    - expect: Protected account links are available.
  4. Open /register and test blank fields, mismatched passwords, duplicate email, and a generated unique email.
    - expect: Invalid registrations show clear validation.
    - expect: Only the valid disposable account is created.
    - expect: The account header reflects the newly registered email.
  5. Click Log out.
    - expect: Anonymous header links replace account actions.
    - expect: Direct protected routes require login.

### 2. Search and Catalog Browsing

**Seed:** `tests/seed.spec.ts`

#### 2.1. Search and browse Books

**File:** `tests/catalog.spec.ts`

**Steps:**
  1. Search for Computing and Internet.
    - expect: A matching results page loads.
    - expect: The matching product is visible.
    - expect: Search text is preserved.
  2. Search for a generated unmatched string and submit an empty search.
    - expect: No-results or empty-state messaging appears.
    - expect: No unrelated product is returned.
    - expect: No application crash occurs.
  3. Open Books and apply Under 25.00, 25.00 - 50.00, and Over 50.00.
    - expect: Each result set matches the selected price range.
    - expect: Filter state is reflected consistently.
  4. Sort by Name: A to Z and Price: Low to High; switch Grid/List and change display count.
    - expect: Ascending sort and view/page-size controls work.
    - expect: Category and filters remain consistent.

### 3. Product and Wishlist

**Seed:** `tests/seed.spec.ts`

#### 3.1. Product controls and wishlist lifecycle

**File:** `tests/product.spec.ts`

**Steps:**
  1. Open /computing-and-internet.
    - expect: Title, 10.00 price, In stock status, quantity 1, Add to cart, Email a friend, and compare controls are visible.
  2. Set quantity to 0 or -1 and click Add to cart.
    - expect: Invalid quantity is rejected or validated.
    - expect: No corrupt cart line is created.
  3. Set quantity to 2 and add to cart.
    - expect: Success notification appears.
    - expect: Cart count and cart state reflect quantity 2.
  4. Add the product to wishlist, open /wishlist, and remove it.
    - expect: Wishlist count and contents update.
    - expect: The removed product disappears.
    - expect: Empty or updated wishlist state is clear.
  5. Test Email a friend and Add to compare list.
    - expect: Required fields and invalid values are validated.
    - expect: The selected product appears in the compare list and no duplicates corrupt it.

### 4. Shopping Cart

**Seed:** `tests/seed.spec.ts`

#### 4.1. Cart add update remove and totals

**File:** `tests/cart.spec.ts`

**Steps:**
  1. Add Computing and Internet quantity 2.
    - expect: Shopping cart count is 2.
    - expect: One correct product line is shown with correct subtotal.
  2. Update quantity to 3.
    - expect: Quantity and totals recalculate.
    - expect: No stale or duplicate line remains.
  3. Enter 0, -1, or text as quantity.
    - expect: The value is rejected or validated.
    - expect: No negative quantity or total is produced.
  4. Remove the item.
    - expect: Cart count returns to 0.
    - expect: Empty-cart message appears.
  5. Add multiple distinct products and exercise valid and invalid optional shipping/gift controls.
    - expect: Each line and the sum remain correct.
    - expect: Invalid optional values do not corrupt totals.

### 5. Checkout

**Seed:** `tests/seed.spec.ts`

#### 5.1. Checkout happy path and validation

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. Add an in-stock product and open /cart.
    - expect: Cart totals and terms control are present.
  2. Try checkout without accepting terms and with an empty cart.
    - expect: Terms/empty-cart state blocks checkout.
    - expect: No order is created.
  3. Accept terms and proceed as the authenticated customer.
    - expect: Checkout begins in sequence.
    - expect: No real financial data is entered.
  4. Submit blank/invalid address fields at Billing and Shipping, then valid disposable address data.
    - expect: Invalid fields block advancement.
    - expect: Valid address advances to shipping.
  5. Select an available shipping method and demo-supported payment option.
    - expect: Selections persist.
    - expect: Review shows correct product, address, shipping, payment, and total.
  6. Confirm only in an explicitly permitted disposable-order environment.
    - expect: Success order number appears.
    - expect: Order is visible in Orders and matches review totals.
  7. Use Back and refresh during checkout.
    - expect: Checkout state remains consistent.
    - expect: No duplicate order or corrupted total is created.

### 6. Account and Address Management

**Seed:** `tests/seed.spec.ts`

#### 6.1. Customer profile address password and orders

**File:** `tests/account.spec.ts`

**Steps:**
  1. Open My account - Customer info.
    - expect: Gender, First name, Last name, Email, Save, and account navigation are visible.
    - expect: Supplied account values are correct.
  2. Clear required fields or enter an invalid email, then Save.
    - expect: Validation prevents invalid profile updates.
  3. Restore and save original values.
    - expect: Save succeeds.
    - expect: The original valid profile remains unchanged.
  4. Add, edit, and remove a disposable address.
    - expect: Address validation works.
    - expect: Created, edited, and removed states are correct.
  5. Submit mismatched or invalid Change password values.
    - expect: Invalid password change is blocked.
    - expect: Shared account password is unchanged.
  6. Open /customer/orders.
    - expect: Only account-owned orders or a valid empty state are shown.
    - expect: No cross-account data is visible.

### 7. Protected Routes and Core E2E

**Seed:** `tests/seed.spec.ts`

#### 7.1. Protected route logout and primary shopping journey

**File:** `tests/e2e.spec.ts`

**Steps:**
  1. Log out and directly open /customer/info, /customer/orders, /customer/addresses, /wishlist, and /cart.
    - expect: Protected account routes require login or redirect.
    - expect: Wishlist/cart follows guest policy without account leakage.
  2. Log in and complete search, product add, cart update, and checkout review.
    - expect: Session and product state persist through navigation.
    - expect: Totals and quantity remain correct.
  3. Confirm a disposable order only if permitted, open Orders, and log out.
    - expect: The order belongs to the authenticated account.
    - expect: Logout removes private access.
  4. Repeat the core flow with isolated browser contexts and clean disposable artifacts.
    - expect: Tests do not depend on leftover state.
    - expect: Failures include URL, expected and actual result, and relevant evidence.
    - expect: No credentials or payment data appear in artifacts.
