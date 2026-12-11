function makeCustomer(overrides = {}) {
  return {
    firstName: 'QA',
    lastName: 'Automation',
    postalCode: '560037',
    ...overrides
  };
}

module.exports = { makeCustomer };
