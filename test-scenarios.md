
# eCommerce Website - Test Scenarios

## Test Scenario Summary

| Module | Scenario Count |
|---|---:|
| Login | 7 |
| Product Listing | 6 |
| Shopping Cart | 7 |
| Checkout | 7 |
| Order Overview | 4 |
| Order Confirmation | 3 |
| **Total** | **34** |

## 1. Login Module

| Scenario ID | Test Scenario | Priority |
|---|---|---|
| TS_LOGIN_001 | Verify login with valid credentials | High |
| TS_LOGIN_002 | Verify login with invalid username | High |
| TS_LOGIN_003 | Verify login with invalid password | High |
| TS_LOGIN_004 | Verify login with both fields empty | High |
| TS_LOGIN_005 | Verify login with username empty | High |
| TS_LOGIN_006 | Verify login with password empty | High |
| TS_LOGIN_007 | Verify logout functionality | Medium |

## 2. Product Listing Module

| Scenario ID | Test Scenario | Priority |
|---|---|---|
| TS_PROD_001 | Verify all expected products are displayed | High |
| TS_PROD_002 | Verify product names and descriptions | Medium |
| TS_PROD_003 | Verify product prices are displayed correctly | High |
| TS_PROD_004 | Verify product images are displayed | Medium |
| TS_PROD_005 | Verify sorting products by price | Medium |
| TS_PROD_006 | Verify sorting products by product name | Medium |

## 3. Shopping Cart Module

| Scenario ID | Test Scenario | Priority |
|---|---|---|
| TS_CART_001 | Verify adding a single product to cart | High |
| TS_CART_002 | Verify adding multiple products to cart | High |
| TS_CART_003 | Verify cart badge count after adding products | High |
| TS_CART_004 | Verify selected products in cart | High |
| TS_CART_005 | Verify removing a product from cart | High |
| TS_CART_006 | Verify cart behavior when all products are removed | Medium |
| TS_CART_007 | Verify navigation between products and cart | Medium |

## 4. Checkout Module

| Scenario ID | Test Scenario | Priority |
|---|---|---|
| TS_CHECKOUT_001 | Verify checkout with valid customer details | High |
| TS_CHECKOUT_002 | Verify checkout with empty first name | High |
| TS_CHECKOUT_003 | Verify checkout with empty last name | High |
| TS_CHECKOUT_004 | Verify checkout with empty postal code | High |
| TS_CHECKOUT_005 | Verify checkout with multiple products | High |
| TS_CHECKOUT_006 | Verify cancel checkout functionality | Medium |
| TS_CHECKOUT_007 | Verify navigation from cart to checkout | High |

## 5. Order Overview Module

| Scenario ID | Test Scenario | Priority |
|---|---|---|
| TS_ORDER_001 | Verify selected products in order overview | High |
| TS_ORDER_002 | Verify item total calculation | High |
| TS_ORDER_003 | Verify tax calculation | High |
| TS_ORDER_004 | Verify final order total calculation | High |

## 6. Order Confirmation Module

| Scenario ID | Test Scenario | Priority |
|---|---|---|
| TS_CONFIRM_001 | Verify order completion after clicking Finish | High |
| TS_CONFIRM_002 | Verify order confirmation message | High |
| TS_CONFIRM_003 | Verify navigation after order completion | Medium |

## Test Scenario Execution Status

| Status | Meaning |
|---|---|
| Not Run | Testing not started |
| Pass | Actual result matches expected result |
| Fail | Actual result differs from expected result |
| Blocked | Execution cannot continue due to an issue |
| Not Applicable | Scenario is outside the applicable test scope |

## Notes

- All scenarios must be converted into detailed test cases.
- Record actual results only after execution.
- Link failed test cases to their corresponding defect reports.
- Do not mark a scenario as Passed based only on assumptions.
