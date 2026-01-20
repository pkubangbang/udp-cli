# UDP CLI Tool

## Project Overview

This is a UDP CLI tool that provides command-line interface functionality for sending, listening, and polling UDP packets. The tool is built with Node.js and uses the `yargs` library for command-line argument parsing. It enables users to interact with UDP services through three main commands: send, listen, and poll.

### Architecture

The project is organized into the following structure:

- `index.js`: Main entry point that sets up the CLI commands using yargs
- `lib/`: Contains command implementations
  - `send.js`: Implements the send command for sending UDP packets
  - `listen.js`: Implements the listen command for receiving UDP packets
  - `poll.js`: Implements the poll command for sending and receiving UDP packets with polling
- `utils/`: Contains utility functions
  - `udp.js`: Core UDP networking functions (send, listen, poll, response)
  - `validators.js`: Input validation and sanitization functions
- Test files: `test-udp-cli.js` and `test-response.js` for testing functionality

### Features

1. **Send Command**: Send UDP packets to a specified target (IP:port) with a custom message
2. **Listen Command**: Listen for incoming UDP packets on a specified port, with optional response functionality
3. **Poll Command**: Send UDP packets and optionally repeat at specified intervals

## Building and Running

### Installation

To install this package globally, run:

```bash
npm install -g .
```

Or use `npm link` from the project directory for development:

```bash
npm link
```

### Usage

Once installed, the tool can be used with the following commands:

#### Send Command
```bash
udp-cli send --target [ip:port] --message [message]
```
Example: `udp-cli send --target 127.0.0.1:8080 --message "Hello World"`

#### Listen Command
```bash
udp-cli listen [port] [--response "response message"]
```
Example: `udp-cli listen 8080 --response "ACK"`

#### Poll Command
```bash
udp-cli poll --target [ip:port] --message [message] [--interval seconds]
```
Example: `udp-cli poll --target 127.0.0.1:8080 --message "Ping" --interval 2`

### Development

To run tests:
```bash
node test-udp-cli.js
```

## Development Conventions

- Input validation is performed using functions in `utils/validators.js`
- All UDP operations are wrapped in Promises for asynchronous handling
- Proper error handling and timeouts are implemented to prevent hanging connections
- The code follows modular design principles with clear separation of concerns
- All UDP operations use IPv4 (udp4) sockets
- Messages are sanitized to prevent oversized packets (max 65507 bytes)

## Dependencies

- `yargs`: For command-line argument parsing and help generation
- Node.js built-in `dgram` module: For UDP networking operations

## Testing

The project includes test files (`test-udp-cli.js` and `test-response.js`) that demonstrate usage and provide basic functionality tests. These tests use the `child_process` module to spawn the CLI tool and verify its behavior.