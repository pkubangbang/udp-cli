const yargs = require('yargs/yargs');
const { hideBin } = require('yargs/helpers');
const { validatePort, sanitizeMessage } = require('../utils/validators');
const { createUdpServer, sendUdpResponse } = require('../utils/udp');

async function handleListenCommand(argv) {
    const port = argv.port || (Array.isArray(argv._) && argv._[1]); // _[0] is the command, _[1] should be the port
    const response = argv.response;

    if (!port) {
        console.error('Missing port for listen command');
        process.exit(1);
    }

    try {
        const validatedPort = validatePort(port);

        // Create the server with a message handler
        const { server, close } = await createUdpServer(validatedPort, async (msg, rinfo) => {
            console.log(`Received message from ${rinfo.address}:${rinfo.port}: ${msg.toString()}`);

            // If a response is specified, send it back to the client
            if (response) {
                try {
                    const sanitizedResponse = sanitizeMessage(response);
                    await sendUdpResponse(rinfo.address, rinfo.port, sanitizedResponse);
                    console.log(`Sent response to ${rinfo.address}:${rinfo.port}: ${sanitizedResponse}`);
                } catch (err) {
                    console.error(`Failed to send response: ${err.message}`);
                }
            }
        });

        // Handle graceful shutdown
        const handleShutdown = async () => {
            console.log('\nClosing UDP server...');
            await close();
            process.exit(0);
        };

        process.on('SIGINT', handleShutdown);
        process.on('SIGTERM', handleShutdown);

        // Keep the process alive indefinitely
        // Wait forever since the server is running
        await new Promise(() => {}); // This keeps the process running indefinitely

    } catch (error) {
        console.error('Error starting UDP listener:', error.message);
        process.exit(1);
    }
}

function buildListenCommand(yargs) {
    return yargs
        .usage('Usage: $0 listen [port] [--response "response message"]')
        .positional('port', {
            describe: 'Port number to listen on',
            type: 'number',
            demandOption: true
        })
        .option('response', {
            describe: 'Response message to send back to clients',
            type: 'string'
        })
        .example('$0 listen 8080', 'Listen for UDP packets on port 8080')
        .example('$0 listen 8080 --response "ACK"', 'Listen and respond with "ACK" to all messages')
        .help(true)
        .alias('help', 'h');
}

module.exports = {
    handleListenCommand,
    buildListenCommand
};