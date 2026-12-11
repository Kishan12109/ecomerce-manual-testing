eCommerce QA – Test Data and Environment Documentation

1. Project Details

| Field | Details |
|---------|---------|
| Project | eCommerce Manual and API Testing |
| UI Application | SauceDemo |
| API Application | DummyJSON |
| UI Testing | Manual Testing |
| API Testing | Functional and Negative Testing |
| API Automation | Postman Web |
| Version Control | GitHub |

2. UI Test Environment

| Component | Details |
|------------|---------|
| Application | https://www.saucedemo.com/ |
| Browser | Web Browser |
| Platform | Cloud-Accessible Demo Application |
| Testing Type | Manual Functional Testing |
| Test Module | Login, Products, Cart, and Checkout |t

UI Test Credentials

| User Type | Username | Password |
|------------|----------|----------|
| Standard User | `standard_user` | `secret_sauce` |

These are publicly provided demonstration credentials, not personal credentials.

3. API Test Environment

| Component | Details |
|------------|----------|
| API Platform | DummyJSON |
| Base URL | https://dummyjson.com |
| API Tool | Postman Web |
| Agent | Postman Cloud Agent |
| Protocol | HTTPS |
| Request Format | JSON |
| Response Format | JSON |


API Endpoints Used

| Module | Method | Endpoint |
|----------|----------|----------|
| Products | GET | `/products/1` |
| Product Search | GET | `/products/search?q=phone` |
| Invalid Product | GET | `/products/99999` |
| Cart | GET | `/carts/1` |
| Create Cart | POST | `/carts/add` |
| Update Cart | PUT | `/carts/1` |
| Update Cart | PATCH | `/carts/1` |
| Delete Cart | DELETE | `/carts/1` |
| Login | POST | `/auth/login` |
| Current User | GET | `/auth/me` |

4. API Test Data

Valid Product Data
```json
{
  "productId": 1
}
```

Valid Cart Creation Data

```json
{
  "userId": 1,
  "products": [
    {
      "id": 1,
      "quantity": 2
    },
    {
      "id": 2,
      "quantity": 1
    }
  ]
}
```

Negative Cart Data – Zero Quantity

```json
{
  "userId": 1,
  "products": [
    {
      "id": 1,
      "quantity": 0
    }
  ]
}
```

Negative Cart Data – Invalid Product

```json
{
  "userId": 1,
  "products": [
    {
      "id": 99999,
      "quantity": 2
    }
  ]
}
```
5. Authentication Test Data

| Scenario | Username | Password |
|------------|----------|----------|
| Valid Login | `emilys` | `emilyspass` |
| Invalid Password | `emilys` | `wrongpassword` |
| Missing Password | `emilys` | Not Provided |
| Missing Username | Not Provided | `emilyspass` |
| Empty Request | Not Provided | Not Provided |

Authentication tokens should be handled through Postman variables and must not be committed as real token values.

6. Test Environment Setup

1. Access SauceDemo through a web browser.
2. Use the public demo credentials for UI testing.
3. Access Postman Web.
4. Configure the Postman Cloud Agent.
5. Create the DummyJSON API collection.
6. Configure request methods, URLs, headers and JSON bodies.
7. Configure authentication using collection variables.
8. Add Post-response assertions.
9. Execute requests and record actual results.
10. Maintain test documentation in GitHub.

7. Environment Limitations

- SauceDemo and DummyJSON are demonstration applications.
- DummyJSON write operations are simulated.
- No production customer or payment data is used.
- The project does not validate real payment processing or production integrations.
- Browser and API behavior may change if the demo applications are updated.

8. Conclusion

This documentation establishes the test environment, application URLs, API endpoints, sample data and authentication scenarios used in the eCommerce QA project.
