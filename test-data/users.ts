/**
 * Public demo accounts that Sauce Demo lists on its own login page.
 * They are not real credentials.
 */
export const DEMO_PASSWORD = 'secret_sauce';

export const users = {
  standard: { username: 'standard_user', password: DEMO_PASSWORD },
  lockedOut: { username: 'locked_out_user', password: DEMO_PASSWORD },
  invalid: { username: 'not_a_user', password: 'wrong_password' },
} as const;

export const customer = {
  firstName: 'Jane',
  lastName: 'Tester',
  postalCode: '04001',
};
