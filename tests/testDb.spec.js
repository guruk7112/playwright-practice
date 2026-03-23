const { test, expect } = require('@playwright/test');
import executeQuery from './Dbutils';

test('Read data from DB', async () => {

  // Fetch data
  const users = await executeQuery('SELECT * FROM login_credentials');

  console.log("DB Data:", users);

  // Validation
  expect(users.length).toBeGreaterThan(0);

});