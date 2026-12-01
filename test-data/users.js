// Public demo credentials published on saucedemo.com (not real accounts).
const PASSWORD = 'secret_sauce';

module.exports = {
  standard: { username: 'standard_user', password: PASSWORD },
  lockedOut: { username: 'locked_out_user', password: PASSWORD },
  invalid: { username: 'wrong_user', password: 'wrong_password' },
};
