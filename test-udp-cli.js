const { spawn } = require('child_process');
const dgram = require('dgram');

console.log('Testing UDP CLI functionality...\n');

// Test 1: Check help command
console.log('Test 1: Help command');
const helpProcess = spawn('udp-cli', ['--help']);

helpProcess.stdout.on('data', (data) => {
    console.log(`Help output: ${data}`);
});

helpProcess.stderr.on('data', (data) => {
    console.error(`Help error: ${data}`);
});

helpProcess.on('close', (code) => {
    console.log(`Help command exited with code ${code}\n`);
    
    // Test 2: Send command
    console.log('Test 2: Send command');
    setTimeout(() => {
        const sendProcess = spawn('udp-cli', ['send', '--target', '127.0.0.1:9999', '--message', 'Test message']);
        
        sendProcess.stdout.on('data', (data) => {
            console.log(`Send output: ${data}`);
        });
        
        sendProcess.stderr.on('data', (data) => {
            console.error(`Send error: ${data}`);
        });
        
        sendProcess.on('close', (code) => {
            console.log(`Send command exited with code ${code}\n`);
            
            // Test 3: Poll command
            console.log('Test 3: Poll command');
            setTimeout(() => {
                const pollProcess = spawn('udp-cli', ['poll', '--target', '127.0.0.1:9999', '--message', 'Poll test']);
                
                pollProcess.stdout.on('data', (data) => {
                    console.log(`Poll output: ${data}`);
                });
                
                pollProcess.stderr.on('data', (data) => {
                    console.error(`Poll error: ${data}`);
                });
                
                pollProcess.on('close', (code) => {
                    console.log(`Poll command exited with code ${code}\n`);
                    console.log('All tests completed!');
                });
            }, 1000);
        });
    }, 1000);
});