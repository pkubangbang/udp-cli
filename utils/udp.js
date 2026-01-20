/**
 * UDP utility functions
 */
const dgram = require('dgram');

/**
 * Creates a UDP client and sends a message
 * @param {string} host - Target host
 * @param {number} port - Target port
 * @param {string} message - Message to send
 * @returns {Promise<void>}
 */
function sendUdpPacket(host, port, message) {
    return new Promise((resolve, reject) => {
        if (!host || !port || !message) {
            reject(new Error('Host, port, and message are required'));
            return;
        }

        let client;
        try {
            client = dgram.createSocket('udp4');
        } catch (err) {
            reject(new Error(`Failed to create UDP socket: ${err.message}`));
            return;
        }

        // Set a timeout to prevent hanging connections
        const timeout = setTimeout(() => {
            client.close(() => {
                reject(new Error('Send operation timed out'));
            });
        }, 5000); // 5 second timeout

        client.on('error', (err) => {
            clearTimeout(timeout);
            client.close(() => {
                reject(new Error(`UDP send error: ${err.message}`));
            });
        });

        client.send(message, port, host, (err) => {
            clearTimeout(timeout);
            if (err) {
                client.close(() => {
                    reject(new Error(`Failed to send UDP packet: ${err.message}`));
                    return;
                });
            }
            client.close(() => resolve());
        });
    });
}

/**
 * Creates a UDP server that listens on a specific port
 * @param {number} port - Port to listen on
 * @param {Function} onMessage - Callback function when a message is received
 * @returns {Promise<Object>} Server object and close function
 */
function createUdpServer(port, onMessage) {
    return new Promise((resolve, reject) => {
        if (!port) {
            reject(new Error('Port is required'));
            return;
        }

        let server;
        try {
            server = dgram.createSocket('udp4');
        } catch (err) {
            reject(new Error(`Failed to create UDP server socket: ${err.message}`));
            return;
        }

        server.on('error', (err) => {
            server.close(() => {
                reject(new Error(`UDP server error: ${err.message}`));
            });
        });

        server.on('message', (msg, rinfo) => {
            if (onMessage) {
                onMessage(msg, rinfo);
            }
        });

        server.on('listening', () => {
            const address = server.address();
            console.log(`UDP server listening on ${address.address}:${address.port}`);
        });

        server.bind(port, () => {
            resolve({
                server,
                close: () => {
                    return new Promise((closeResolve) => {
                        server.close(() => {
                            console.log('UDP server closed.');
                            closeResolve();
                        });
                    });
                }
            });
        });
    });
}

/**
 * Creates a UDP client for polling (send and receive with timeout)
 * @param {string} host - Target host
 * @param {number} port - Target port
 * @param {string} message - Message to send
 * @param {number} interval - Interval in seconds between requests (0 means no repeat)
 * @param {number} timeoutDuration - Timeout duration in ms (default 5000)
 * @returns {Promise<void>}
 */
function pollUdpServer(host, port, message, interval = 1, timeoutDuration = 5000) {
    return new Promise((resolve, reject) => {
        if (!host || !port || !message) {
            reject(new Error('Host, port, and message are required'));
            return;
        }

        let client;
        try {
            client = dgram.createSocket('udp4');
        } catch (err) {
            reject(new Error(`Failed to create UDP socket: ${err.message}`));
            return;
        }

        // Function to send the message
        const sendMessage = () => {
            client.send(message, port, host, (err) => {
                if (err) {
                    client.close(() => {
                        reject(new Error(`Failed to send UDP packet: ${err.message}`));
                        return;
                    });
                }
                console.log(`Sent message to ${host}:${port}: ${message}`);
            });
        };

        // Function to setup timeout
        const setupTimeout = () => {
            return setTimeout(() => {
                console.log(`Poll timeout: No response received within ${timeoutDuration / 1000} seconds`);
                client.close(() => resolve());
            }, timeoutDuration);
        };

        // Set up initial timeout
        let timeout = setupTimeout();

        client.on('error', (err) => {
            clearTimeout(timeout);
            client.close(() => {
                reject(new Error(`UDP poll error: ${err.message}`));
            });
        });

        // Send the initial message
        sendMessage();

        // Listen for response
        client.on('message', (msg, rinfo) => {
            clearTimeout(timeout);
            console.log(`Received response from ${rinfo.address}:${rinfo.port}: ${msg.toString()}`);

            // If interval is specified and greater than 0, continue polling
            if (interval > 0) {
                // Schedule the next message after the interval
                setTimeout(() => {
                    // Set up a new timeout for the next poll cycle
                    timeout = setupTimeout();

                    // Send the next message
                    sendMessage();
                }, interval * 1000); // Convert seconds to milliseconds
            } else {
                client.close(() => resolve());
            }
        });
    });
}

/**
 * Sends a UDP response back to the client
 * @param {string} host - Client host to send response to
 * @param {number} port - Client port to send response to
 * @param {string} message - Response message to send
 * @returns {Promise<void>}
 */
function sendUdpResponse(host, port, message) {
    return new Promise((resolve, reject) => {
        if (!host || !port || !message) {
            reject(new Error('Host, port, and message are required for response'));
            return;
        }

        let client;
        try {
            client = dgram.createSocket('udp4');
        } catch (err) {
            reject(new Error(`Failed to create UDP socket for response: ${err.message}`));
            return;
        }

        // Set a timeout to prevent hanging connections
        const timeout = setTimeout(() => {
            client.close(() => {
                reject(new Error('Response send operation timed out'));
            });
        }, 5000); // 5 second timeout

        client.on('error', (err) => {
            clearTimeout(timeout);
            client.close(() => {
                reject(new Error(`UDP response error: ${err.message}`));
            });
        });

        client.send(message, port, host, (err) => {
            clearTimeout(timeout);
            if (err) {
                client.close(() => {
                    reject(new Error(`Failed to send UDP response: ${err.message}`));
                    return;
                });
            }
            client.close(() => resolve());
        });
    });
}

module.exports = {
    sendUdpPacket,
    createUdpServer,
    pollUdpServer,
    sendUdpResponse
};