API Automation Execution Report

1. Project Information

| Field | Details |
|--------|---------|
| Project | eCommerce API Testing |
| Application | DummyJSON |
| Tool | Postman Web |
| Testing Type | API Functional and Automation Testing |
| Execution Environment | Postman Cloud Agent |
| Test Cases | API-025 to API-030 |

2. Automation Coverage

The automated test suite covers:

- Product details retrieval
- Product search
- Cart retrieval
- Cart creation
- Cart update using PUT
- Cart update using PATCH
- Cart deletion
- Valid user authentication
- Retrieving authenticated user details
- Invalid password validation
- Missing password validation
- Missing username validation
- Empty login request validation

3. Individual Automation Results

Metric| Result
Automated request configurations| 13
Assertions executed individually| 65
Assertions passed individually| 65
Assertions failed individually| 0

Note: These figures represent individually executed and confirmed tests. They are not the aggregate Collection Runner results.

4. Test Automation Features

- HTTP status code validation
- Response body validation
- Data type validation
- Required field validation
- Authentication token validation
- Negative scenario validation
- Response time validation
- Collection variable usage for access tokens

5. Defects and Validation Gaps Identified

The earlier manual API testing identified these validation gaps in DummyJSON:

1. Cart creation accepted a request without a userId.
2. Cart creation accepted a product quantity of zero.
3. Cart creation accepted a negative product quantity.
4. Cart creation accepted an invalid product ID.

These are expected business-rule validations for a production eCommerce API. DummyJSON is a demonstration API, so these observations should be treated as validation gaps rather than confirmed production defects.

6. Execution Limitations

- DummyJSON simulates write operations.
- POST, PUT, PATCH and DELETE operations do not permanently modify the underlying sample data.
- Results demonstrate API testing and automation skills against a public demo API.
- Aggregate Collection Runner results have not been recorded in this report.

7. Conclusion

Functional and negative API scenarios were automated using Postman Web.

The project demonstrates practical experience in API request validation, response assertions, authentication testing, negative testing, and collection-based automation.
