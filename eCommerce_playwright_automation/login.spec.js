const { test, expect } = require('../fixtures/test-fixtures');
const { users } = require('../test-data/users');

test.describe('Login and authentication', () => {
  test('LOGIN_001 - Standard user can log in', async ({ loginPage, page }) => {
    await loginPage.login(users.standard.username, users.standard.password);
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.locator('.title')).toHaveText('Products');
  });

  test('LOGIN_002 - Invalid password shows an error', async ({ loginPage }) => {
    await loginPage.login(users.invalid.username, users.invalid.password);
    await expect(loginPage.error).toContainText('Username and password do not match');
  });

  test('LOGIN_003 - Empty username and password show validation', async ({ loginPage }) => {
    await loginPage.login('', '');
    await expect(loginPage.error).toContainText('Username is required');
  });

  test('LOGIN_004 - Missing password shows validation', async ({ loginPage }) => {
    await loginPage.login(users.standard.username, '');
    await expect(loginPage.error).toContainText('Password is required');
  });

  test('LOGIN_005 - Locked out user cannot log in', async ({ loginPage }) => {
    await loginPage.login(users.lockedOut.username, users.lockedOut.password);
    await expect(loginPage.error).toContainText('locked out');
  });

  test('LOGIN_006 - Login page displays username and password fields', async ({ loginPage }) => {
    await expect(loginPage.username).toBeVisible();
    await expect(loginPage.password).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('LOGIN_007 - Successful login displays inventory URL', async ({ loginPage, page }) => {
    await loginPage.login(users.standard.username, users.standard.password);
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('LOGIN_008 - Logout returns user to login page', async ({ loginPage, page }) => {
    await loginPage.login(users.standard.username, users.standard.password);
    await page.locator('#react-burger-menu-btn').click();
    await page.locator('#logout_sidebar_link').click();
    await expect(page).toHaveURL(/saucedemo\.com\/?$/);
    await expect(loginPage.loginButton).toBeVisible();
  });
});
