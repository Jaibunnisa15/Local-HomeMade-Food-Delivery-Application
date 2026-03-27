const axios = require('axios');

const USER_SERVICE_URL = 'http://localhost:5001/api/users';

const testAdminRegistration = async (email, password, secret) => {
  try {
    console.log(`Testing registration for ${email}...`);
    const res = await axios.post(`${USER_SERVICE_URL}/register`, {
      name: 'Test Admin',
      email,
      password,
      adminSecret: secret
    });
    console.log('Registration Success:', res.data);
    return res.data;
  } catch (err) {
    console.error('Registration Failed:', err.response ? err.response.data : err.message);
  }
};

const testLogin = async (email, password) => {
  try {
    console.log(`Testing login for ${email}...`);
    const res = await axios.post(`${USER_SERVICE_URL}/login`, {
      email,
      password
    });
    console.log('Login Success:', res.data);
    return res.data;
  } catch (err) {
    console.error('Login Failed:', err.response ? err.response.data : err.message);
  }
};

async function runTests() {
  const email = `admin_${Date.now()}@example.com`;
  const password = 'password123';
  const secret = 'adminsecret';

  const reg = await testAdminRegistration(email, password, secret);
  if (reg && reg.success) {
    await testLogin(email, password);
  }
}

runTests();
