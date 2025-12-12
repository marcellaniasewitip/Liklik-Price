<?php

require_once('../includes/cors.php');
require_once('../includes/db_config.php'); 
require_once('../includes/jwt_utils.php'); 

http_response_code(200);

$response = array();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    $response = ['status' => 'error', 'message' => 'Invalid request method. Only POST is allowed.'];
    echo json_encode($response);
    exit;
}

// Get JSON POST data
$data = json_decode(file_get_contents("php://input"), true);

$identifier = $data['identifier'] ?? ''; 
$password = $data['password'] ?? '';

if (empty($identifier) || empty($password)) {
    http_response_code(400);
    $response = ['status' => 'error', 'message' => 'Username/Email and Password are required.'];
} else {
    // 3. Prepare SQL statement for security (Prepared Statements prevent SQL Injection)
    // Check if identifier matches username OR email
    $sql = "SELECT user_id, username, password_hash, role FROM users WHERE username = ? OR email = ? LIMIT 1";
    
    if ($stmt = $conn->prepare($sql)) {
        $stmt->bind_param("ss", $identifier, $identifier);
        $stmt->execute();
        $result = $stmt->get_result();

        if ($result->num_rows === 1) {
            $user = $result->fetch_assoc();
            $hashed_password = $user['password_hash'];

            // 4. Secure Password Verification (CRITICAL SECURITY STEP)
            if (password_verify($password, $hashed_password)) {
                
                // --- JWT GENERATION (New Logic) ---
                $payload = [
                    'user_id' => $user['user_id'],
                    'role' => strtolower($user['role']),
                ];
                
                $jwt_token = create_jwt($payload);
                                
                // Authentication successful
                $response = [
                    'status' => 'success',
                    'message' => 'Login successful.',
                    'username' => $user['username'],
                    'role' => strtolower($user['role']), 
                    'token' => $jwt_token 
                ];
                
            } else {
                // Password incorrect
                http_response_code(401); 
                $response = ['status' => 'error', 'message' => 'Invalid credentials.'];
            }
        } else {
            // Username/Email not found
            http_response_code(401); 
            $response = ['status' => 'error', 'message' => 'Invalid credentials.'];
        }
        $stmt->close();
    } else {
        http_response_code(500); 
        $response = ['status' => 'error', 'message' => 'Database error: ' . $conn->error];
    }
}

$conn->close();
echo json_encode($response);

?>