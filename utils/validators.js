/**
 * Utility functions for validating inputs
 */

/**
 * Validates and parses a target string in the format "ip:port"
 * @param {string} targetStr - Target string in format "ip:port"
 * @returns {Object} Object containing ip and port
 */
function parseTarget(targetStr) {
    if (!targetStr || typeof targetStr !== 'string') {
        throw new Error('Target must be a non-empty string in the format ip:port');
    }

    const parts = targetStr.split(':');
    if (parts.length !== 2) {
        throw new Error('Target must be in the format ip:port');
    }

    const [ip, portStr] = parts;
    
    // Validate IP address format (basic validation)
    if (!isValidIP(ip)) {
        throw new Error('Invalid IP address format');
    }

    const port = parseInt(portStr, 10);
    if (isNaN(port) || port < 1 || port > 65535) {
        throw new Error('Port must be a number between 1 and 65535');
    }

    return { ip, port };
}

/**
 * Validates IP address format
 * @param {string} ip - IP address to validate
 * @returns {boolean} True if valid IP format
 */
function isValidIP(ip) {
    // Basic IPv4 validation
    const ipv4Regex = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/;
    const match = ip.match(ipv4Regex);
    
    if (!match) return false;
    
    // Check that each octet is between 0 and 255
    for (let i = 1; i <= 4; i++) {
        const octet = parseInt(match[i], 10);
        if (octet < 0 || octet > 255) {
            return false;
        }
    }
    
    return true;
}

/**
 * Validates port number
 * @param {number|string} port - Port to validate
 * @returns {number} Validated port number
 */
function validatePort(port) {
    const portNum = typeof port === 'string' ? parseInt(port, 10) : port;
    
    if (typeof portNum !== 'number' || isNaN(portNum) || portNum < 1 || portNum > 65535) {
        throw new Error('Port must be a number between 1 and 65535');
    }
    
    return portNum;
}

/**
 * Sanitizes a message string
 * @param {string} message - Message to sanitize
 * @returns {string} Sanitized message
 */
function sanitizeMessage(message) {
    if (typeof message !== 'string') {
        throw new Error('Message must be a string');
    }
    
    // Basic sanitization: trim whitespace and limit length
    const sanitized = message.trim();
    
    if (sanitized.length === 0) {
        throw new Error('Message cannot be empty');
    }
    
    // Limit message length to prevent oversized packets
    if (sanitized.length > 65507) { // Max UDP payload size minus headers
        throw new Error('Message too long (maximum 65507 characters)');
    }
    
    return sanitized;
}

module.exports = {
    parseTarget,
    isValidIP,
    validatePort,
    sanitizeMessage
};