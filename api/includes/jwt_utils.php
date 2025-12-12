<?php

// Define a strong, unique secret key. 
define('JWT_SECRET_KEY', 'hV5p4yG0zF9t2Xq7rB3nJ8kL6wM1oP5sT4uI9vA6eC2dO7fH3gQ8'); 

// Define token expiration time (e.g., 24 hours)
define('JWT_EXPIRY_SECONDS', 86400); 

function create_jwt(array $payload): string {
    $header = json_encode(['typ' => 'JWT', 'alg' => 'HS256']);
    $base64UrlHeader = str_replace(['+', '/', '='], ['-', '_', ''], base64_encode($header));

    // Add standard claims
    $issuedAt = time();
    $expirationTime = $issuedAt + JWT_EXPIRY_SECONDS;
    
    $payload_with_claims = array_merge($payload, [
        'iat' => $issuedAt,
        'exp' => $expirationTime,
    ]);

    $base64UrlPayload = str_replace(['+', '/', '='], ['-', '_', ''], base64_encode(json_encode($payload_with_claims)));

    // Create Signature
    $signature = hash_hmac('sha256', $base64UrlHeader . "." . $base64UrlPayload, JWT_SECRET_KEY, true);
    $base64UrlSignature = str_replace(['+', '/', '='], ['-', '_', ''], base64_encode($signature));

    // Assemble JWT
    return $base64UrlHeader . "." . $base64UrlPayload . "." . $base64UrlSignature;
}

function validate_jwt(string $jwt): ?array {
    $parts = explode('.', $jwt);
    if (count($parts) !== 3) {
        return null;
    }

    list($header, $payload, $signature) = $parts;

    // 1. Verify Signature
    $expectedSignature = hash_hmac('sha256', $header . "." . $payload, JWT_SECRET_KEY, true);
    $base64UrlExpectedSignature = str_replace(['+', '/', '='], ['-', '_', ''], base64_encode($expectedSignature));
    
    if ($base64UrlExpectedSignature !== $signature) {
        return null; 
    }

    // 2. Decode Payload
    $decodedPayload = json_decode(base64_decode(str_replace(['-', '_'], ['+', '/'], $payload)), true);

    if (!$decodedPayload || !isset($decodedPayload['exp'])) {
        return null; 
    }

    // 3. Check Expiration
    if ($decodedPayload['exp'] < time()) {
        return null; 
    }

    return $decodedPayload;
}
?>