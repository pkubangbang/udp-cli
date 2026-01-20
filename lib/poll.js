const yargs = require('yargs/yargs');
const { hideBin } = require('yargs/helpers');
const { parseTarget, sanitizeMessage } = require('../utils/validators');
const { pollUdpServer } = require('../utils/udp');

async function handlePollCommand(argv) {
    const { target, message, interval } = argv;

    if (!target || !message) {
        console.error('Missing required arguments for poll command. Both --target and --message are required.');
        process.exit(1);
    }

    try {
        const { ip, port } = parseTarget(target);
        const sanitizedMessage = sanitizeMessage(message);
        await pollUdpServer(ip, port, sanitizedMessage, interval);
    } catch (error) {
        console.error('Error polling UDP server:', error.message);
        process.exit(1);
    }
}

function buildPollCommand(yargs) {
    return yargs
        .usage('Usage: $0 poll --target [ip:port] --message [message] [--interval seconds]')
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
        .option('interval', {
            describe: 'Interval in seconds between requests (default: 1)',
            type: 'number',
            default: 1
        })
        .example('$0 poll --target 127.0.0.1:8080 --message "Ping"', 'Poll a UDP server')
        .example('$0 poll --target 127.0.0.1:8080 --message "Ping" --interval 2', 'Poll with custom interval')
        .help(true)
        .alias('help', 'h');
}

module.exports = {
    handlePollCommand,
    buildPollCommand
};