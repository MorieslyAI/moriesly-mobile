/**
 * CORS Test Script
 * Test apakah backend API bisa diakses dari berbagai origins
 */

const https = require('https');
const http = require('http');

// Konfigurasi
const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:8080';
const TEST_ENDPOINT = '/health';

// Origins yang akan ditest
const TEST_ORIGINS = [
  'http://localhost:3000',
  'https://moriesly.com',
  'capacitor://localhost',
  'http://localhost',
  'https://localhost',
  'ionic://localhost',
  null, // Request tanpa origin (mobile apps)
];

console.log('🧪 CORS Testing Tool');
console.log('='.repeat(60));
console.log(`Backend URL: ${BACKEND_URL}`);
console.log(`Test Endpoint: ${TEST_ENDPOINT}`);
console.log('='.repeat(60));
console.log('');

/**
 * Test CORS dengan origin tertentu
 */
function testCORS(origin) {
  return new Promise((resolve, reject) => {
    const url = new URL(BACKEND_URL + TEST_ENDPOINT);
    const isHttps = url.protocol === 'https:';
    const httpModule = isHttps ? https : http;

    const options = {
      hostname: url.hostname,
      port: url.port || (isHttps ? 443 : 80),
      path: url.pathname,
      method: 'GET',
      headers: {},
    };

    // Set Origin header kalau ada
    if (origin) {
      options.headers['Origin'] = origin;
    }

    const req = httpModule.request(options, (res) => {
      let data = '';

      res.on('data', (chunk) => {
        data += chunk;
      });

      res.on('end', () => {
        const result = {
          origin: origin || '(no origin)',
          statusCode: res.statusCode,
          corsHeaders: {
            'access-control-allow-origin':
              res.headers['access-control-allow-origin'],
            'access-control-allow-credentials':
              res.headers['access-control-allow-credentials'],
          },
          success: res.statusCode === 200,
          response: data,
        };
        resolve(result);
      });
    });

    req.on('error', (error) => {
      reject({
        origin: origin || '(no origin)',
        error: error.message,
        success: false,
      });
    });

    req.end();
  });
}

/**
 * Format hasil test
 */
function formatResult(result) {
  const icon = result.success ? '✅' : '❌';
  const originText = result.origin.padEnd(30);

  if (result.error) {
    console.log(`${icon} ${originText} ERROR: ${result.error}`);
    return;
  }

  const status = `Status: ${result.statusCode}`;
  const allowOrigin = result.corsHeaders['access-control-allow-origin'];
  const corsStatus = allowOrigin ? `CORS: ${allowOrigin}` : 'CORS: Not Set';

  console.log(`${icon} ${originText} ${status} | ${corsStatus}`);
}

/**
 * Main test function
 */
async function runTests() {
  console.log('Testing CORS from different origins...\n');

  const results = [];

  for (const origin of TEST_ORIGINS) {
    try {
      const result = await testCORS(origin);
      results.push(result);
      formatResult(result);
    } catch (error) {
      results.push(error);
      formatResult(error);
    }
  }

  console.log('\n' + '='.repeat(60));
  console.log('📊 Test Summary');
  console.log('='.repeat(60));

  const passed = results.filter((r) => r.success).length;
  const failed = results.filter((r) => !r.success).length;

  console.log(`Total Tests: ${results.length}`);
  console.log(`✅ Passed: ${passed}`);
  console.log(`❌ Failed: ${failed}`);

  if (failed > 0) {
    console.log('\n⚠️  Some tests failed!');
    console.log('Make sure backend CORS is configured correctly.');
    console.log('Check moriesly-be/server.js');
  } else {
    console.log('\n🎉 All tests passed!');
    console.log('Backend CORS is configured correctly for mobile apps.');
  }

  console.log('\n💡 Tips:');
  console.log('- If mobile origins fail, update server.js CORS config');
  console.log('- Deploy backend changes to VM server');
  console.log('- Restart backend service after changes');
  console.log('');

  process.exit(failed > 0 ? 1 : 0);
}

// Jalankan tests
runTests().catch((error) => {
  console.error('❌ Error running tests:', error);
  process.exit(1);
});
