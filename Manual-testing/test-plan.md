
# eCommerce Website - Test Plan

## 1. Project Information

| Attribute | Details |
|---|---|
| Project Name | eCommerce Website Manual Testing |
| Application | SauceDemo (Swag Labs) |
| Application URL | https://www.saucedemo.com/ |
| Testing Type | Manual Testing |
| Testing Approach | Black-box Testing |
| Test Environment | Web Browser |
| Test Documentation | GitHub Markdown |
| Project Status | In Progress |

## 2. Objective

The objective of this project is to validate the critical functionalities of an eCommerce application and ensure that customers can successfully log in, browse products, manage their shopping cart and complete the checkout process.

The project demonstrates practical QA activities including test planning, test scenario identification, test case design, test execution, defect reporting and regression testing.

## 3. Scope of Testing

### In Scope

- Login and authentication
- Product listing and product information
- Product sorting
- Add products to shopping cart
- Remove products from shopping cart
- Shopping cart validation
- Checkout information
- Order overview and price validation
- Order completion and confirmation
- UI and basic usability validation
- Regression testing of critical workflows

### Out of Scope

- Payment gateway integration with real financial transactions
- Production database testing
- Performance and load testing
- Security penetration testing
- Third-party integrations
- Mobile application testing

## 4. Testing Approach

Testing will be performed manually using a web browser.

The following testing techniques will be applied:

1. Positive Testing
2. Negative Testing
3. Boundary Value Analysis
4. Equivalence Partitioning
5. Functional Testing
6. UI Testing
7. End-to-End Testing
8. Exploratory Testing
9. Smoke Testing
10. Regression Testing

## 5. Test Environment

| Component | Details |
|---|---|
| Application | SauceDemo |
| Browser | Chrome / Edge |
| Platform | Web |
| Environment | Public demo application |
| Test Data | Public demo credentials |
| Documentation | GitHub |

Browser version and execution date should be recorded during actual test execution.

## 6. Test Data

| Data ID | Description | Value |
|---|---|---|
| TD01 | Valid username | standard_user |
| TD02 | Valid password | secret_sauce |
| TD03 | Invalid username | invalid_user |
| TD04 | Invalid password | invalid_password |
| TD05 | Empty username | Blank |
| TD06 | Empty password | Blank |
| TD07 | Valid first name | Kishan |
| TD08 | Valid last name | Kumar |
| TD09 | Valid postal code | 560037 |

Use only public demo accounts. Do not enter real payment or personal information.

## 7. Entry Criteria

- Application is accessible.
- Test environment is available.
- Test scenarios and test cases are prepared.
- Required test data is available.
- Browser is ready for execution.

## 8. Exit Criteria

- All planned test cases have been executed or have a documented reason for not being executed.
- Critical and high-priority defects are reported.
- Failed test cases have supporting evidence where possible.
- Regression testing is completed for relevant fixes.
- Test execution summary is prepared.

## 9. Defect Management

Defects will be documented with:

- Defect ID
- Defect title
- Module
- Steps to reproduce
- Expected result
- Actual result
- Severity
- Priority
- Evidence
- Defect status

Only reproducible observations will be reported as actual defects.

## 10. Risks and Mitigation

| Risk | Mitigation |
|---|---|
| Demo application unavailable | Retry later and record environment issue |
| Test data limitations | Use supported public demo accounts |
| Application behavior changes | Revalidate test scenarios |
| Browser compatibility issues | Record browser and version |
| Incomplete test execution | Track pending cases |

## 11. Deliverables

1. Test Plan
2. Test Scenarios
3. Detailed Test Cases
4. Test Execution Report
5. Defect Reports
6. Regression Checklist
7. Test Summary Report

## 12. Completion Status

Project documentation is being prepared.

Login, product listing and basic cart functionality have been exercised manually. Individual test results will be recorded in the execution report after the outcomes are documented.

Remaining modules will be tested in subsequent execution cycles.
