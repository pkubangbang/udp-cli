const yargs = require('yargs/yargs');
const { hideBin } = require('yargs/helpers');
const { parseTarget, sanitizeMessage } = require('../utils/validators');
const { sendUdpPacket } = require('../utils/udp');

async function handleSendCommand(argv) {
    const { target, message } = argv;

    if (!target || !message) {
        console.error('Missing required arguments for send command. Both --target and --message are required.');
        process.exit(1);
    }

    try {
        const { ip, port } = parseTarget(target);
        const sanitizedMessage = sanitizeMessage(message);
        await sendUdpPacket(ip, port, sanitizedMessage);
        console.log(`Message sent to ${ip}:${port}`);
    } catch (error) {
        console.error('Error sending UDP packet:', error.message);
        process.exit(1);
    }
}

function buildSendCommand(yargs) {
    return yargs
        .usage('Usage: $0 send --target [ip:port] --message [message]')
        .option('target', {
            describe: 'Target IP address and port in format ip:port',
            type: 'string',
            demandOption: true
        })
        .option('message', {
            describe: 'Message to send',
            type: 'string',
            demandOption: true
        })
        .example('$0 send --target 127.0.0.1:8080 --message "Hello World"', 'Send a UDP packet')
        .help(true)
        .alias('help', 'h');
}

module.exports = {
    handleSendCommand,
    buildSendCommand
};