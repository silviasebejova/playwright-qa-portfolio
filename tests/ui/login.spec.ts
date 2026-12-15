import { test } from './fixtures';
import { users } from '../../test-data/users';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('standard user can log in', async ({ loginPage, inventoryPage }) => {
    await loginPage.login(users.standard.username, users.standard.password);
    await inventoryPage.expectLoaded();
  });

  test('locked out user sees an error', async ({ loginPage }) => {
    await loginPage.login(users.lockedOut.username, users.lockedOut.password);
    await loginPage.expectError('Sorry, this user has been locked out.');
  });

  test('wrong credentials are rejected', async ({ loginPage }) => {
    await loginPage.login(users.invalid.username, users.invalid.password);
    await loginPage.expectError('Username and password do not match');
  });

  // Data-driven negative tests for required fields
  const missingFields = [
    { case: 'empty username', username: '', password: 'any', message: 'Username is required' },
    { case: 'empty password', username: 'standard_user', password: '', message: 'Password is required' },
  ];

  for (const data of missingFields) {
    test(`validation: ${data.case}`, async ({ loginPage }) => {
      await loginPage.login(data.username, data.password);
      await loginPage.expectError(data.message);
    });
  }
});
