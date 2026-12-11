const users = {
  standard: { username: 'standard_user', password: 'secret_sauce' },
  lockedOut: { username: 'locked_out_user', password: 'secret_sauce' },
  problem: { username: 'problem_user', password: 'secret_sauce' },
  performance: { username: 'performance_glitch_user', password: 'secret_sauce' },
  invalid: { username: 'standard_user', password: 'wrong_password' },
  empty: { username: '', password: '' }
};

const checkoutCustomer = {
  firstName: 'QA',
  lastName: 'Engineer',
  postalCode: '560037'
};

module.exports = { users, checkoutCustomer };
