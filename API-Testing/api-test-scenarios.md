eCommerce API – Test Scenarios

Application: DummyJSON
Tool: Postman Web

1. Product API Scenarios

| ID | Test Scenario | Expected Result |
|------|--------------|-----------------|
| API-001 | Retrieve product using valid ID | HTTP 200 and product details |
| API-002 | Search products using valid keyword | HTTP 200 and matching products |
| API-003 | Retrieve product using invalid ID | HTTP 404 |
| API-004 | Search using unavailable keyword | HTTP 200 with zero results |

2. Cart API Scenarios

| ID | Test Scenario | Expected Result |
|------|--------------|-----------------|
| API-005 | Retrieve existing cart | HTTP 200 and cart details |
| API-006 | Create cart with valid data | HTTP 201 and cart response |
| API-007 | Update cart using PUT | HTTP 200 and updated response |
| API-008 | Update cart using PATCH | HTTP 200 and updated response |
| API-009 | Delete existing cart | HTTP 200 and deletion confirmation |
| API-010 | Retrieve invalid cart ID | HTTP 404 |
| API-011 | Create cart without user ID | Reject invalid request |
| API-012 | Create cart without products | Reject invalid request |
| API-013 | Create cart with zero quantity | Reject invalid quantity |
| API-014 | Create cart with negative quantity | Reject invalid quantity |
| API-015 | Create cart with invalid product ID | Reject invalid product |
| API-016 | Create cart with invalid user ID | Reject invalid user |

3. Authentication API Scenarios

| ID | Test Scenario | Expected Result |
|------|--------------|-----------------|
| API-017 | Login using valid credentials | HTTP 200 and access token |
| API-018 | Login using incorrect password | Authentication rejected |
| API-019 | Login without password | Request rejected |
| API-020 | Login without username | Request rejected |
| API-021 | Login with empty request body | Request rejected |
| API-022 | Retrieve current user without token | HTTP 401 |
| API-023 | Retrieve current user with invalid token | HTTP 401 |
| API-024 | Retrieve current user with valid token | HTTP 200 and user details |

4. Automated API Scenarios

| ID | Automated Validation |
|------|---------------------|
| AUTO-001 | HTTP status code validation |
| AUTO-002 | API response time validation |
| AUTO-003 | Product ID validation |
| AUTO-004 | Product title and price validation |
| AUTO-005 | Product search response validation |
| AUTO-006 | Cart ID and user ID validation |
| AUTO-007 | Cart product quantity validation |
| AUTO-008 | Cart creation response validation |
| AUTO-009 | PUT and PATCH response validation |
| AUTO-010 | Cart deletion confirmation |
| AUTO-011 | Login access token validation |
| AUTO-012 | Current user details validation |
| AUTO-013 | Invalid login response validation |
| AUTO-014 | Missing credential validation |
5. Testing Notes

- HTTP status codes and response bodies should be validated together.
- Negative scenarios should verify that invalid inputs are handled correctly.
- Authentication scenarios should verify token generation and access control.
- DummyJSON simulates write operations; successful write responses do not establish permanent data persistence.
- Expected behavior for cart validation scenarios represents typical production eCommerce business rules.
