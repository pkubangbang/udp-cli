#!/usr/bin/env node

const yargs = require('yargs/yargs');
const { hideBin } = require('yargs/helpers');

const { handleSendCommand, buildSendCommand } = require('./lib/send');
const { handleListenCommand, buildListenCommand } = require('./lib/listen');
const { handlePollCommand, buildPollCommand } = require('./lib/poll');

yargs(hideBin(process.argv))
    .usage('Usage: $0 <command> [options]')
    .command('send', 'Send a UDP packet to a target', buildSendCommand, handleSendCommand)
    .command('listen', 'Listen for UDP packets on a port', buildListenCommand, handleListenCommand)
    .command('poll', 'Send and receive UDP packet (poll)', buildPollCommand, handlePollCommand)
    .demandCommand(1, 'A command is required')
    .help()
    .alias('help', 'h')
    .argv;