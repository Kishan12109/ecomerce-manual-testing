API Testing – Test Plan

1. Project Overview

Project: eCommerce API Testing
Application: DummyJSON
API Documentation: https://dummyjson.com/docs
Testing Tool: Postman Web
Execution Environment: Postman Cloud Agent
Testing Type: Functional, Negative and Automated API Testing

2. Objectives

- Validate eCommerce product APIs.
- Verify cart creation, retrieval, update and deletion.
- Validate user authentication and authorization.
- Verify HTTP status codes and response structures.
- Identify API validation gaps through negative testing.
- Automate response validations using Postman scripts.

3. Scope of Testing

In Scope

Product APIs

- Retrieve product details.
- Search products.
- Validate invalid product IDs.
- Validate empty search results.

Cart APIs

- Retrieve cart details.
- Create a cart.
- Update a cart using PUT.
- Update a cart using PATCH.
- Delete a cart.
- Validate missing and invalid input fields.
- Validate product quantities and IDs.

Authentication APIs

- Login with valid credentials.
- Login with invalid credentials.
- Login without username.
- Login without password.
- Login with an empty request body.
- Retrieve authenticated user details.
- Validate missing and invalid authentication tokens.

Out of Scope

- Payment gateway integration.
- Real payment processing.
- Production database validation.
- Load and performance testing.
- Third-party shipping integrations.

4. Test Approach

1. Understand API endpoints and expected behavior.
2. Prepare positive and negative test scenarios.
3. Configure HTTP methods, headers, authorization and request bodies.
4. Execute API requests using Postman Web.
5. Validate status codes and response bodies.
6. Add automated assertions using Postman JavaScript scripts.
7. Record actual results and validation gaps.
8. Organize requests into a Postman collection.

5. Entry Criteria

- API documentation is available.
- Postman Web account is accessible.
- DummyJSON API endpoints are reachable.
- Test scenarios and expected results are prepared.

6. Exit Criteria

- Planned API scenarios have been executed.
- Automated assertions have been reviewed.
- Failed tests and validation gaps are documented.
- Execution results are recorded.
- Postman collection is saved in GitHub.

7. Test Environment

Component| Details
API| DummyJSON
Tool| Postman Web
Agent| Cloud Agent
Protocol| HTTPS
Data Format| JSON
Automation| Postman JavaScript assertions
Version Control| GitHub

8. Risks and Limitations

- DummyJSON is a demonstration API, not a production eCommerce backend.
- Write operations are simulated and do not permanently modify sample data.
- API behavior may differ from real production business rules.
- Test results depend on external API availability.

9. Deliverables

- API Test Plan
- API Test Scenarios
- API Test Cases
- Postman Collection
- API Automation Execution Report
- Defect and Validation Gap Summary

10. Completion Summary

This project demonstrates API test planning, functional and negative testing, authentication validation, response verification, automated assertions and version-controlled test documentation.
