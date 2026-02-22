// Simple test script to verify backend is working
const axios = require('axios');

const BASE_URL = 'http://localhost:3000';

async function testBackend() {
  console.log('🧪 Testing Backend Integration...\n');

  try {
    // Test 1: GET /data
    console.log('Test 1: Fetching initial data (GET /data)');
    const getResponse = await axios.get(`${BASE_URL}/data`);
    console.log('✅ Success! Initial data:', getResponse.data);
    console.log('');

    // Test 2: POST /data (simulate ESP32)
    console.log('Test 2: Sending sensor data (POST /data)');
    const testData = {
      temperature: 25.5,
      humidity: 60.0,
      light: 650,
      moisture: 55.0
    };
    const postResponse = await axios.post(`${BASE_URL}/data`, testData);
    console.log('✅ Success! Server response:', postResponse.data);
    console.log('');

    // Test 3: GET /data again to verify update
    console.log('Test 3: Fetching updated data (GET /data)');
    const getResponse2 = await axios.get(`${BASE_URL}/data`);
    console.log('✅ Success! Updated data:', getResponse2.data);
    console.log('');

    // Verify data was updated
    if (JSON.stringify(getResponse2.data) === JSON.stringify(testData)) {
      console.log('✅ All tests passed! Backend is working correctly.');
    } else {
      console.log('⚠️ Warning: Data might not have updated correctly.');
      console.log('Expected:', testData);
      console.log('Received:', getResponse2.data);
    }

  } catch (error) {
    console.error('❌ Test failed!');
    if (error.code === 'ECONNREFUSED') {
      console.error('Backend server is not running. Start it with: npm run backend');
    } else {
      console.error('Error:', error.message);
    }
  }
}

// Run tests
testBackend();
