eCommerce Website – Detailed Test Cases

| Field | Details |
|---------|---------|
| Application | SauceDemo (Swag Labs) |
| URL | https://www.saucedemo.com/ |
| Testing Type | Manual Testing |
| Test Case Count | 34 |
| Document Status | In Progress |


---

Test Execution Guidelines

| Status | Description |
|---------|-------------|
| Not Run | Test case not yet executed |
| Pass | Actual result matches expected result |
| Fail | Actual result differs from expected result |
| Blocked | Testing cannot proceed due to an issue |
| Not Applicable | Test case is not applicable |

Test credentials

| Field | Value |
|---------|---------|
| Username | `standard_user` |
| Password | `secret_sauce` |


General precondition: Application is accessible and the browser is ready.

---

1. Login Module

TC_LOGIN_001 – Login with valid credentials

Priority: High
Precondition: User is on the login page.
Test Data: Valid username and password.

Steps:

1. Open SauceDemo.
2. Enter "standard_user" in the username field.
3. Enter "secret_sauce" in the password field.
4. Click Login.

Expected Result:

- User should log in successfully.
- Products page should be displayed.
- Product inventory should be visible.

Actual Result: To be recorded after execution.
Status: Not Run

TC_LOGIN_002 – Login with invalid username

Priority: High
Precondition: User is on the login page.

Steps:

1. Enter an invalid username.
2. Enter the valid password.
3. Click Login.

Expected Result:

- Login should be unsuccessful.
- An appropriate error message should be displayed.
- User should remain on the login page.

Actual Result: To be recorded after execution.
Status: Not Run

TC_LOGIN_003 – Login with invalid password

Priority: High

Steps:

1. Enter "standard_user".
2. Enter an incorrect password.
3. Click Login.

Expected Result:

- User should not be authenticated.
- An appropriate error message should be displayed.

Actual Result: To be recorded after execution.
Status: Not Run

TC_LOGIN_004 – Login with both fields empty

Priority: High

Steps:

1. Open the login page.
2. Leave username and password empty.
3. Click Login.

Expected Result:

- Login should not proceed.
- Validation message should indicate that username is required.

Actual Result: To be recorded after execution.
Status: Not Run

TC_LOGIN_005 – Login with empty username

Priority: High

Steps:

1. Leave username empty.
2. Enter a valid password.
3. Click Login.

Expected Result:

- Login should be unsuccessful.
- Username validation message should appear.

Actual Result: To be recorded after execution.
Status: Not Run

TC_LOGIN_006 – Login with empty password

Priority: High

Steps:

1. Enter a valid username.
2. Leave password empty.
3. Click Login.

Expected Result:

- Login should be unsuccessful.
- Password validation message should appear.

Actual Result: To be recorded after execution.
Status: Not Run

TC_LOGIN_007 – Verify logout functionality

Priority: Medium
Precondition: User is successfully logged in.

Steps:

1. Open the application menu.
2. Click Logout.

Expected Result:

- User should be logged out.
- Login page should be displayed.
- Protected product pages should no longer be accessible without authentication.

Actual Result: To be recorded after execution.
Status: Not Run

---

2. Product Listing Module

TC_PROD_001 – Verify product listing

Priority: High

Steps:

1. Log in with valid credentials.
2. Open the products page.
3. Observe the product listing.

Expected Result:

- Expected inventory should be displayed.
- Each product should have a name, image, description, price and action button.

Actual Result: To be recorded after execution.
Status: Not Run

TC_PROD_002 – Verify product names and descriptions

Priority: Medium

Steps:

1. Log in.
2. Open the products page.
3. Inspect each product name and description.

Expected Result:

- Product names and descriptions should be displayed.
- Text should be readable and associated with the correct product.

Actual Result: To be recorded after execution.
Status: Not Run

TC_PROD_003 – Verify product prices

Priority: High

Steps:

1. Open the products page.
2. Observe the displayed prices.
3. Compare prices across the listed products.

Expected Result:

- Every product should display a price.
- Prices should use a consistent currency format.
- Prices should correspond to the respective products.

Actual Result: To be recorded after execution.
Status: Not Run

TC_PROD_004 – Verify product images

Priority: Medium

Steps:

1. Open the products page.
2. Inspect the images for all products.
3. Check whether images load correctly.

Expected Result:

- Product images should load without broken-image indicators.
- Images should be associated with their respective products.

Actual Result: To be recorded after execution.
Status: Not Run

TC_PROD_005 – Sort products by price

Priority: Medium

Steps:

1. Open the products page.
2. Select Price (low to high).
3. Verify the displayed price sequence.
4. Select Price (high to low).
5. Verify the sequence again.

Expected Result:

- Low-to-high sorting should display prices in ascending order.
- High-to-low sorting should display prices in descending order.

Actual Result: To be recorded after execution.
Status: Not Run

TC_PROD_006 – Sort products by name

Priority: Medium

Steps:

1. Open the products page.
2. Select Name (A to Z).
3. Verify alphabetical order.
4. Select Name (Z to A).
5. Verify reverse alphabetical order.

Expected Result:

- Products should be sorted alphabetically in the selected direction.
- Product information should remain associated with the correct product.

Actual Result: To be recorded after execution.
Status: Not Run

---

3. Shopping Cart Module

TC_CART_001 – Add a single product to cart

Priority: High

Steps:

1. Log in.
2. Select any product.
3. Click Add to cart.
4. Observe the cart badge.

Expected Result:

- Selected product should be added to the cart.
- Cart badge should display 1.
- Product button should change to Remove.

Actual Result: To be recorded after execution.
Status: Not Run

TC_CART_002 – Add multiple products to cart

Priority: High

Steps:

1. Open the products page.
2. Add two different products.
3. Observe the cart badge.
4. Open the cart.

Expected Result:

- Both products should be added.
- Cart badge should display 2.
- Both selected products should appear in the cart.

Actual Result: To be recorded after execution.
Status: Not Run

TC_CART_003 – Verify cart badge count

Priority: High

Steps:

1. Add one product.
2. Verify cart badge.
3. Add another product.
4. Verify cart badge again.
5. Remove one product.

Expected Result:

- Cart badge should increase when products are added.
- Cart badge should decrease when products are removed.
- Badge should reflect the current cart quantity.

Actual Result: To be recorded after execution.
Status: Not Run

TC_CART_004 – Verify selected products in cart

Priority: High

Steps:

1. Add two products.
2. Open the cart.
3. Compare products in the cart with selected products.

Expected Result:

- Only selected products should appear.
- Product name, description and price should be correct.

Actual Result: To be recorded after execution.
Status: Not Run

TC_CART_005 – Remove a product from cart

Priority: High

Steps:

1. Add a product to the cart.
2. Open the cart.
3. Click Remove for the selected product.

Expected Result:

- Selected product should be removed.
- Cart should no longer display that product.
- Cart badge should update accordingly.

Actual Result: To be recorded after execution.
Status: Not Run

TC_CART_006 – Verify empty cart

Priority: Medium

Steps:

1. Add a product to the cart.
2. Open the cart.
3. Remove all products.
4. Observe the cart.

Expected Result:

- No products should remain in the cart.
- Cart badge should no longer show a positive quantity.
- Checkout should not contain any removed products.

Actual Result: To be recorded after execution.
Status: Not Run

TC_CART_007 – Navigate between products and cart

Priority: Medium

Steps:

1. Add a product to the cart.
2. Open the cart.
3. Click Continue Shopping.
4. Return to the products page.
5. Open the cart again.

Expected Result:

- User should navigate between the products page and cart successfully.
- Previously selected product should remain in the cart.

Actual Result: To be recorded after execution.
Status: Not Run

---

4. Checkout Module

TC_CHECKOUT_001 – Checkout with valid customer details

Priority: High

Steps:

1. Log in.
2. Add a product to the cart.
3. Open the cart.
4. Click Checkout.
5. Enter first name, last name and postal code.
6. Click Continue.

Test Data: Kishan / Kumar / 560037

Expected Result:

- Customer details should be accepted.
- User should navigate to the order overview page.

Actual Result: To be recorded after execution.
Status: Not Run

TC_CHECKOUT_002 – Checkout with empty first name

Priority: High

Steps:

1. Add a product to the cart.
2. Start checkout.
3. Leave first name empty.
4. Enter last name and postal code.
5. Click Continue.

Expected Result:

- Checkout should not proceed.
- First-name validation message should be displayed.

Actual Result: To be recorded after execution.
Status: Not Run

TC_CHECKOUT_003 – Checkout with empty last name

Priority: High

Steps:

1. Start checkout.
2. Enter first name.
3. Leave last name empty.
4. Enter postal code.
5. Click Continue.

Expected Result:

- Checkout should not proceed.
- Last-name validation message should be displayed.

Actual Result: To be recorded after execution.
Status: Not Run

TC_CHECKOUT_004 – Checkout with empty postal code

Priority: High

Steps:

1. Start checkout.
2. Enter first and last name.
3. Leave postal code empty.
4. Click Continue.

Expected Result:

- Checkout should not proceed.
- Postal-code validation message should be displayed.

Actual Result: To be recorded after execution.
Status: Not Run

TC_CHECKOUT_005 – Checkout with multiple products

Priority: High

Steps:

1. Add two different products to the cart.
2. Start checkout.
3. Enter valid customer details.
4. Click Continue.

Expected Result:

- Checkout should proceed successfully.
- Both selected products should appear in the order overview.

Actual Result: To be recorded after execution.
Status: Not Run

TC_CHECKOUT_006 – Cancel checkout

Priority: Medium

Steps:

1. Add a product to the cart.
2. Start checkout.
3. Click Cancel.

Expected Result:

- User should return to the cart.
- Previously selected product should remain in the cart.

Actual Result: To be recorded after execution.
Status: Not Run

TC_CHECKOUT_007 – Navigate from cart to checkout

Priority: High

Steps:

1. Add a product to the cart.
2. Open the cart.
3. Click Checkout.

Expected Result:

- Checkout information page should be displayed.
- User should be able to enter customer details.

Actual Result: To be recorded after execution.
Status: Not Run

---

5. Order Overview Module

TC_ORDER_001 – Verify products in order overview

Priority: High

Steps:

1. Add two products to the cart.
2. Complete checkout information.
3. Open the order overview page.
4. Compare listed products with cart products.

Expected Result:

- All selected products should appear in the order overview.
- Product names and prices should match the cart.

Actual Result: To be recorded after execution.
Status: Not Run

TC_ORDER_002 – Verify item total calculation

Priority: High

Steps:

1. Add multiple products.
2. Proceed to order overview.
3. Note the individual product prices.
4. Calculate the sum manually.
5. Compare it with Item total.

Expected Result:

- Item total should equal the sum of all selected product prices.

Actual Result: To be recorded after execution.
Status: Not Run

TC_ORDER_003 – Verify tax calculation

Priority: High

Steps:

1. Proceed to order overview.
2. Note the displayed item total.
3. Calculate the expected tax using the application's displayed tax rate.
4. Compare the calculated tax with the displayed tax.

Expected Result:

- Displayed tax should be calculated correctly.
- Any rounding should follow the application's currency precision.

Actual Result: To be recorded after execution.
Status: Not Run

TC_ORDER_004 – Verify final order total

Priority: High

Steps:

1. Proceed to order overview.
2. Note item total and tax.
3. Add item total and tax manually.
4. Compare the result with the displayed total.

Expected Result:

- Final total should equal item total plus tax.

Actual Result: To be recorded after execution.
Status: Not Run

---

6. Order Confirmation Module

TC_CONFIRM_001 – Complete an order

Priority: High

Steps:

1. Add a product to the cart.
2. Complete checkout information.
3. Verify the order overview.
4. Click Finish.

Expected Result:

- Order should complete successfully.
- Confirmation page should be displayed.

Actual Result: To be recorded after execution.
Status: Not Run

TC_CONFIRM_002 – Verify order confirmation message

Priority: High

Steps:

1. Complete the checkout process.
2. Observe the confirmation page.

Expected Result:

- Appropriate order confirmation message should be displayed.
- Confirmation content should be visible and readable.

Actual Result: To be recorded after execution.
Status: Not Run

TC_CONFIRM_003 – Verify navigation after order completion

Priority: Medium

Steps:

1. Complete an order.
2. Click Back Home.
3. Observe the application.

Expected Result:

- User should navigate to the products page.
- Completed order should not remain as an unsubmitted checkout.

Actual Result: To be recorded after execution.
Status: Not Run

---

7. Test Execution Summary

Update this section after executing the test cases.

Metric| Count
Total Test Cases| 34
Passed| 0
Failed| 0
Blocked| 0
Not Run| 34

Pass Percentage: Calculate after execution.

Formula:

Pass Percentage = (Passed Test Cases / Executed Test Cases) × 100

Do not include Not Run or Blocked cases in the denominator.

---

8. Defect Reporting Reference

For every failed test case, create a defect report containing:

- Defect ID
- Related Test Case ID
- Defect Title
- Module
- Environment
- Preconditions
- Steps to Reproduce
- Expected Result
- Actual Result
- Severity
- Priority
- Screenshot or evidence
- Defect Status

Only report defects that have been reproduced and verified.

---

9. Important Testing Notes

1. Execute each test case independently.
2. Record actual results immediately after execution.
3. Update status only after verifying the expected result.
4. Capture screenshots for failed test cases.
5. Do not report expected demo limitations as application defects.
6. Retest failed cases after a fix or relevant revalidation.
7. Maintain accurate execution dates and browser details.

Project Status: In Progress
Document Owner: Kishankumar Kulkarni
Testing Approach: Independent eCommerce Manual Testing Practice Project
