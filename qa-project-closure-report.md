eCommerce QA Project – Closure Report

1. Project Overview

| Field | Details |
|---------|---------|
| Project | eCommerce Website Manual and API Testing |
| UI Application | SauceDemo |
| API Application | DummyJSON |
| UI Testing | Manual Functional Testing |
| API Testing | Functional and Negative Testing |
| API Automation | Postman Web |
| Version Control | GitHub |

2. Project Objectives

- Validate critical eCommerce shopping workflows.
- Test product browsing and cart functionality.
- Validate checkout and order placement.
- Verify REST API functionality.
- Perform positive and negative API testing.
- Automate API response assertions.
- Document test results and validation gaps.

3. Manual Testing Summary

The following UI modules were tested:

| Module | Test Cases |
|---------|-----------|
| Login | 7 |
| Products | 6 |
| Cart | 7 |
| Checkout | 7 |
| Order Overview | 4 |
| Order Confirmation | 3 |
| **Total** | **34** |

Reported execution result: 34 passed, 0 failed.

4. API Testing Summary

API testing covered:

- Product details and search.
- Cart retrieval, creation, update and deletion.
- Invalid product and cart requests.
- Authentication and token validation.
- Missing and invalid credentials.
- Negative input validation.

A total of 24 functional and negative API scenarios were documented.

5. API Automation Summary

| Metric | Result |
|---------|--------|
| Automated Request Configurations | 13 |
| Individually Confirmed Assertions Passed | 65 |
| Individually Confirmed Assertions Failed | 0 |

Automation coverage includes:

- HTTP status code validation.
- Response body validation.
- Product and cart data validation.
- Response time validation.
- Authentication token validation.
- Negative login validation.
- Postman collection variables.

Note: The 65 assertions represent individually confirmed test executions. Aggregate Collection Runner results were not independently recorded.

6. Validation Gaps Identified

Four cart validation gaps were identified during negative testing:

1. Cart creation without userId.
2. Cart creation with zero quantity.
3. Cart creation with negative quantity.
4. Cart creation with an invalid product ID.

These observations were documented in the API defect report.

They are demo API validation gaps, not confirmed defects in a production eCommerce application.

7. Tools and Technologies

| Tool | Purpose |
|---------|---------|
| SauceDemo | UI Functional Testing |
| DummyJSON | REST API Testing |
| Postman Web | API Execution and Automation |
| Postman Cloud Agent | Cloud-Based API Execution |
| GitHub | Test Documentation and Version Control |
| Markdown | Test Documentation |

8. Project Deliverables

Manual Testing

- Test Plan
- Test Scenarios
- Test Cases
- Test Execution Report
- Requirement Traceability Matrix
- Test Summary Report

API Testing

- API Test Plan
- API Test Scenarios
- API Test Cases
- Postman Collection
- API Automation Execution Report
- API Defect Report
- Test Data and Environment Documentation

9. Project Limitations

- Testing was performed against public demonstration applications.
- DummyJSON write operations are simulated.
- Real payment processing was not tested.
- Production database and third-party integrations were outside the scope.
- Aggregate Postman Collection Runner results remain unverified.

10. Final Conclusion

The eCommerce QA project demonstrates practical experience in manual UI testing, REST API testing, negative testing, authentication testing, Postman automation, test documentation and defect reporting.

The project provides a version-controlled portfolio of QA activities and test deliverables suitable for demonstrating hands-on testing skills.
