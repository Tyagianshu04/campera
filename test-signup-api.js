const http = require('http');

const testData = JSON.stringify({
  name: "Node Test User",
  email: "nodetest@test.com",
  password: "test123456",
  role: "student",
  college: "Test College",
  branch: "Computer Science",
  year: "2nd Year"
});

const options = {
  hostname: 'localhost',
  port: 5000,
  path: '/api/auth/register',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': testData.length
  }
};

console.log('Testing signup API...');
console.log('Endpoint: http://localhost:5000/api/auth/register\n');

const req = http.request(options, (res) => {
  let data = '';

  res.on('data', (chunk) => {
    data += chunk;
  });

  res.on('end', () => {
    console.log(`Status Code: ${res.statusCode}`);
    console.log(`Response: ${data}\n`);
    
    if (res.statusCode === 201 || res.statusCode === 200) {
      console.log('✓ SUCCESS! Signup API is working!');
    } else {
      console.log('✗ ERROR: Unexpected status code');
    }
  });
});

req.on('error', (error) => {
  console.error('✗ ERROR:', error.message);
  console.error('Error code:', error.code);
  console.error('Error stack:', error.stack);
  console.error('\nMake sure the backend server is running on port 5000');
});

req.write(testData);
req.end();
