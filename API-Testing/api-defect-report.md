eCommerce API – Defect Report

1. # Project Information

| Field | Details |
|--------|---------|
| Project | eCommerce API Testing |
| Application | DummyJSON |
| Testing Tool | Postman Web |
| Testing Type | API Negative Testing |
| Environment | Public Demo API |
| Module | Shopping Cart |

2. Defect Summary

During negative API testing, four cart input validation gaps were identified.

| Defect ID | Scenario | Actual Result | Suggested Severity |
|-----------|------------|---------------|-------------------|
| API-BUG-001 | Missing userId | HTTP 201; cart created without userId | Medium |
| API-BUG-002 | Zero product quantity | HTTP 201; request accepted | Medium |
| API-BUG-003 | Negative product quantity | HTTP 201; request accepted | Medium |
| API-BUG-004 | Invalid product ID | HTTP 201; cart response returned | Medium |


Important: These are observed validation gaps against a demo API. Severity is provisional and would depend on production business requirements and impact.

3. Detailed Defect Reports

API-BUG-001 – Cart Creation Without User ID

Module: Cart API
Endpoint: POST "/carts/add"
Suggested Severity: Medium

Steps to Reproduce:

1. Open Postman.
2. Select POST method.
3. Enter "https://dummyjson.com/carts/add".
4. Set Body to raw JSON.
5. Submit:

{
  "products": [
    {
      "id": 1,
      "quantity": 2
    }
  ]
}

Expected Result:

- API should reject the request if userId is mandatory.
- Appropriate validation error should be returned.

Actual Result:

- HTTP 201 returned.
- Response did not contain the userId.

Status: Observed validation gap.

---

API-BUG-002 – Cart Creation With Zero Quantity

Module: Cart API
Endpoint: POST "/carts/add"
Suggested Severity: Medium

Steps to Reproduce:

1. Open POST "/carts/add".
2. Submit:

{
  "userId": 1,
  "products": [
    {
      "id": 1,
      "quantity": 0
    }
  ]
}

Expected Result:

- API should reject zero quantity.
- Validation error should be returned.

Actual Result:

- HTTP 201 returned.
- Request was accepted.

Status: Observed validation gap.

---

API-BUG-003 – Cart Creation With Negative Quantity

Module: Cart API
Endpoint: POST "/carts/add"
Suggested Severity: Medium

Steps to Reproduce:

1. Open POST "/carts/add".
2. Submit:

{
  "userId": 1,
  "products": [
    {
      "id": 1,
      "quantity": -2
    }
  ]
}

Expected Result:

- API should reject negative quantity.
- Appropriate validation error should be returned.

Actual Result:

- HTTP 201 returned.
- Request was accepted.

Status: Observed validation gap.

---

API-BUG-004 – Cart Creation With Invalid Product ID

Module: Cart API
Endpoint: POST "/carts/add"
Suggested Severity: Medium

Steps to Reproduce:

1. Open POST "/carts/add".
2. Submit:

{
  "userId": 1,
  "products": [
    {
      "id": 99999,
      "quantity": 2
    }
  ]
}

Expected Result:

- API should reject a product ID that does not exist.
- Appropriate validation error should be returned.

Actual Result:

- HTTP 201 returned.
- Response included a generated cart ID.

Status: Observed validation gap.

---

4. Overall Defect Analysis

Metric| Count
Validation gaps identified| 4
Missing required field| 1
Invalid quantity scenarios| 2
Invalid product reference| 1

5. QA Recommendations

1. Validate mandatory userId before cart creation.
2. Reject zero and negative product quantities.
3. Verify product IDs against available products.
4. Return appropriate HTTP error responses for invalid requests.
5. Add negative test cases to the regression suite.
6. Re-test the scenarios after validation improvements.

6. Conclusion

Negative API testing identified four cart input validation gaps in the DummyJSON demonstration API.

This exercise demonstrates practical experience in:

- API negative testing
- Request payload validation
- HTTP status code analysis
- Defect documentation
- Expected versus actual result comparison
- QA recommendations and risk identification

Environment limitation: DummyJSON is a public demonstration API. These observations should not be represented as confirmed defects in a production eCommerce system.
