import { spawn } from 'child_process';

const server = spawn('node', ['build/index.js']);

function sendRequest(method, params = {}) {
  const request = {
    jsonrpc: '2.0',
    id: Date.now(),
    method,
    params
  };
  server.stdin.write(JSON.stringify(request) + '\n');
}

server.stdout.on('data', (data) => {
  console.log('Response:', data.toString());
  // After receiving response, we can exit for this simple test
  process.exit(0);
});

server.stderr.on('data', (data) => {
  console.error('Log:', data.toString());
});

// Test list_tools
console.log('Testing list_tools...');
sendRequest('notifications/initialized'); // MCP initialization
sendRequest('tools/list');
