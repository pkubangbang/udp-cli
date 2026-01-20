# UDP CLI Tool

A command-line interface tool for sending, listening, and polling UDP packets.

## Installation

To install globally:

```bash
npm install -g .
```

Or use `npm link` from the project directory for development:

```bash
npm link
```

## Usage

The tool provides three main commands:

### Send Command
Send a UDP packet to a target address.

```bash
udp-cli send --target [ip:port] --message [message]
```

Example:
```bash
udp-cli send --target 127.0.0.1:8080 --message "Hello World"
```

### Listen Command
Listen for UDP packets on a specific port, with optional response functionality.

```bash
udp-cli listen [port] [--response "response message"]
```

Examples:
```bash
udp-cli listen 8080
udp-cli listen 8080 --response "ACK"
```

### Poll Command
Send UDP packets and optionally repeat at specified intervals.

```bash
udp-cli poll --target [ip:port] --message [message] [--interval seconds]
```

Examples:
```bash
udp-cli poll --target 127.0.0.1:8080 --message "Ping"
udp-cli poll --target 127.0.0.1:8080 --message "Ping" --interval 2
```

## Features

- **Send**: Send UDP packets to any target IP and port
- **Listen**: Listen for incoming UDP packets on a specified port
- **Poll**: Send UDP packets repeatedly at specified intervals
- **Response**: Listen command can optionally send responses back to clients
- **Input Validation**: Validates IP addresses and port numbers
- **Message Sanitization**: Ensures messages are properly formatted and not oversized
- **Timeout Handling**: Prevents hanging connections with appropriate timeouts

## Development

To run tests:
```bash
node test-udp-cli.js
```

## License

MIT