eCommerce API – Detailed Test Cases

Application: DummyJSON
Tool: Postman Web
Test Type: Functional, Negative and Authentication Testing

1. Product API Test Cases

| Test ID | Test Description | Expected Result |
|----------|-----------------|-----------------|
| API-TC-001 | Send GET request to `/products/1` | HTTP 200; product details returned |
| API-TC-002 | Search using `/products/search?q=phone` | HTTP 200; matching products returned |
| API-TC-003 | Request `/products/99999` | HTTP 404 |
| API-TC-004 | Search using an unavailable keyword | HTTP 200; total equals 0 |

2. Cart API Test Cases

| Test ID | Test Description | Expected Result |
|----------|-----------------|-----------------|
| API-TC-005 | GET `/carts/1` | HTTP 200; cart details returned |
| API-TC-006 | POST `/carts/add` with valid user and products | HTTP 201; cart response returned |
| API-TC-007 | PUT `/carts/1` with updated products | HTTP 200; updated response returned |
| API-TC-008 | PATCH `/carts/1` with updated products | HTTP 200; updated response returned |
| API-TC-009 | DELETE `/carts/1` | HTTP 200; deletion confirmation returned |
| API-TC-010 | GET `/carts/99999` | HTTP 404 |
| API-TC-011 | POST cart without `userId` | Expected validation rejection |
| API-TC-012 | POST cart without products | Expected validation rejection |
| API-TC-013 | POST cart with quantity 0 | Expected validation rejection |
| API-TC-014 | POST cart with negative quantity | Expected validation rejection |
| API-TC-015 | POST cart with invalid product ID | Expected validation rejection |
| API-TC-016 | POST cart with invalid user ID | HTTP 404 |

3. Authentication Test Cases

| Test ID | Test Description | Expected Result |
|----------|-----------------|-----------------|
| API-TC-017 | Login with valid username and password | HTTP 200; access token returned |
| API-TC-018 | Login with incorrect password | HTTP 400; authentication rejected |
| API-TC-019 | Login without password | HTTP 400 |
| API-TC-020 | Login without username | HTTP 400 |
| API-TC-021 | Login with empty JSON body | HTTP 400 |
| API-TC-022 | GET `/auth/me` without token | HTTP 401 |
| API-TC-023 | GET `/auth/me` with invalid token | HTTP 401 |
| API-TC-024 | GET `/auth/me` with valid token | HTTP 200; user details returned |

4. Automation Test Cases

| Test ID | Automated Validation | Expected Result |
|----------|---------------------|-----------------|
| AUTO-TC-001 | Validate product API status code | HTTP 200 |
| AUTO-TC-002 | Validate product response time | Below 2000 ms |
| AUTO-TC-003 | Validate product ID | ID equals 1 |
| AUTO-TC-004 | Validate product title | Non-empty string |
| AUTO-TC-005 | Validate product price | Numeric value |
| AUTO-TC-006 | Validate search response products array | Array returned |
| AUTO-TC-007 | Validate search total count | Numeric and greater than 0 |
| AUTO-TC-008 | Validate cart ID and user ID | Expected IDs returned |
| AUTO-TC-009 | Validate cart products and quantities | Non-empty array; positive quantities |
| AUTO-TC-010 | Validate cart creation response | HTTP 201 and correct user ID |
| AUTO-TC-011 | Validate PUT cart response | HTTP 200 and expected quantity |
| AUTO-TC-012 | Validate PATCH cart response | HTTP 200 and expected quantity |
| AUTO-TC-013 | Validate deletion response | `isDeleted` equals `true` |
| AUTO-TC-014 | Validate successful login | Access and refresh tokens returned |
| AUTO-TC-015 | Validate authenticated user | Correct username and user details |
| AUTO-TC-016 | Validate invalid login | HTTP 400 and no tokens returned |
| AUTO-TC-017 | Validate missing password | HTTP 400 and no tokens returned |
| AUTO-TC-018 | Validate missing username | HTTP 400 and no tokens returned |
| AUTO-TC-019 | Validate empty login request | HTTP 400 and no tokens returned |

5. Important Execution Notes

- The expected results for cart input validation represent normal production eCommerce business rules.
- DummyJSON accepted some invalid cart inputs during testing. These are recorded as validation gaps, not as successful business-rule validations.
- DummyJSON write operations are simulated and do not permanently update its sample database.
- Actual execution outcomes must be recorded separately from expected results.
