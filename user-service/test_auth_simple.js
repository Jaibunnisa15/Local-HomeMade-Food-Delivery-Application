const http = require('http');

const options = (path, method, data) => ({
  hostname: 'localhost',
  port: 5001,
  path: `/api/users${path}`,
  method: method,
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(JSON.stringify(data))
  }
});

const request = (path, method, data) => {
  return new Promise((resolve, reject) => {
    const req = http.request(options(path, method, data), (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => resolve({ statusCode: res.statusCode, body: JSON.parse(body) }));
    });
    req.on('error', reject);
    req.write(JSON.stringify(data));
    req.end();
  });
};

async function runTests() {
  const email = `admin_${Date.now()}@example.com`;
  const password = 'password123';
  const secret = 'adminsecret';

  console.log('--- Testing Registration ---');
  try {
    const regRes = await request('/register', 'POST', {
      name: 'Test Admin',
      email,
      password,
      adminSecret: secret
    });
    console.log('Reg Status:', regRes.statusCode);
    console.log('Reg Body:', regRes.body);

    if (regRes.statusCode === 201) {
      console.log('--- Testing Login ---');
      const loginRes = await request('/login', 'POST', { email, password });
      console.log('Login Status:', loginRes.statusCode);
      console.log('Login Body:', loginRes.body);

      console.log('--- Testing Wrong Password ---');
      const wrongPassRes = await request('/login', 'POST', { email, password: 'wrong' });
      console.log('Wrong Pass Status:', wrongPassRes.statusCode);
      console.log('Wrong Pass Body:', wrongPassRes.body);
    }
  } catch (err) {
    console.error('Error during test:', err.message);
  }
}

runTests();
