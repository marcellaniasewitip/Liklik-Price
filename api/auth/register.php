<?php

require_once('../includes/cors.php');
require_once('../includes/db_config.php'); 

$response = array();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    $response = ['status' => 'error', 'message' => 'Invalid request method.'];
    echo json_encode($response);
    exit;
}

// Get JSON POST data
$data = json_decode(file_get_contents("php://input"), true);

$username = trim($data['username'] ?? '');
$email = trim($data['email'] ?? '');
$password = $data['password'] ?? '';

// 3. Basic Validation
if (empty($username) || empty($email) || empty($password)) {
    $response = ['status' => 'error', 'message' => 'All fields are required.'];
} else if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $response = ['status' => 'error', 'message' => 'Invalid email format.'];
} else if (strlen($password) < 8) {
    $response = ['status' => 'error', 'message' => 'Password must be at least 8 characters long.'];
} else {
    // 4. Check for Existing User (Username or Email)
    $stmt = $conn->prepare("SELECT user_id FROM users WHERE username = ? OR email = ?");
    $stmt->bind_param("ss", $username, $email);
    $stmt->execute();
    $stmt->store_result();

    if ($stmt->num_rows > 0) {
        $response = ['status' => 'error', 'message' => 'Username or email already exists.'];
        $stmt->close();
    } else {
        $stmt->close();

        // 5. Hash Password (CRITICAL SECURITY STEP)
        $hashed_password = password_hash($password, PASSWORD_DEFAULT);
        
        // 6. Insert New User
        $stmt = $conn->prepare("INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)");
        
        if ($stmt) {
            $stmt->bind_param("sss", $username, $email, $hashed_password);
            
            if ($stmt->execute()) {
                $response = ['status' => 'success', 'message' => 'Account created successfully.'];
            } else {
                $response = ['status' => 'error', 'message' => 'Database insert failed: ' . $stmt->error];
            }
            $stmt->close();
        } else {
            $response = ['status' => 'error', 'message' => 'Database prepare failed: ' . $conn->error];
        }
    }
}

$conn->close();
echo json_encode($response);
?>