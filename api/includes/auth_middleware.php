<?php

require_once __DIR__ . '/jwt_utils.php';

if (!defined('REQUIRED_ROLE')) {
    define('REQUIRED_ROLE', 'guest');
}

function authenticate_request(): array {
    // 1. Get the Authorization header
    $headers = getallheaders();
    $authHeader = $headers['Authorization'] ?? $headers['authorization'] ?? null;

    if (empty($authHeader) || !preg_match('/Bearer\s(\S+)/', $authHeader, $matches)) {
        if (REQUIRED_ROLE !== 'guest') {
            http_response_code(401);
            echo json_encode(["status" => "error", "message" => "Access Denied: Bearer token missing or invalid format."]);
            exit();
        }
        return ['user_id' => 0, 'role' => 'guest']; 
    }
    
    $jwt = $matches[1];

    // 2. Validate the JWT
    $decodedPayload = validate_jwt($jwt);

    if (!$decodedPayload) {
        http_response_code(401);
        echo json_encode(["status" => "error", "message" => "Access Denied: Token is invalid or expired."]);
        exit();
    }
    
    // 3. Check Role Authorization
    $userRole = strtolower($decodedPayload['role'] ?? 'user');
    $requiredRole = strtolower(REQUIRED_ROLE);

    if ($requiredRole === 'admin' && $userRole !== 'admin') {
        http_response_code(403);
        echo json_encode(["status" => "error", "message" => "Forbidden: Insufficient privileges. Admin access required."]);
        exit();
    }
    
    // Authentication and Authorization successful
    return $decodedPayload;
}

// Automatically run authentication for every included file
$current_user = authenticate_request();

?>