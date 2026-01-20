const dgram = require('dgram');

// Create a UDP client to send a message and listen for a response
const client = dgram.createSocket('udp4');

const message = Buffer.from('Test message for bidirectional communication');
const serverAddress = '127.0.0.1';
const serverPort = 9997;

client.on('error', (err) => {
    console.error(`Client error: ${err.stack}`);
    client.close();
});

client.on('message', (msg, rinfo) => {
    console.log(`Received response from ${rinfo.address}:${rinfo.port}: ${msg.toString()}`);
    client.close(); // Close after receiving response
});

// Send the message to the server
client.send(message, serverPort, serverAddress, (err) => {
    if (err) {
        console.error(`Error sending message: ${err}`);
        client.close();
        return;
    }
    console.log(`Message sent to ${serverAddress}:${serverPort}`);
    
    // Keep the client alive to receive the response
    setTimeout(() => {
        console.log('Timeout: No response received');
        client.close();
    }, 3000); // 3 second timeout
});