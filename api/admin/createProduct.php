<?php

// 1. Define the required role BEFORE including the middleware
define('REQUIRED_ROLE', 'admin'); 

require_once('../../includes/cors.php');
require_once('../../includes/db_config.php'); 
require_once('../../includes/auth_middleware.php'); 

http_response_code(200); 

$data = json_decode(file_get_contents("php://input"), true);
$response = [];

// Check for correct request method
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405); 
    $response = ['status' => 'error', 'message' => 'Invalid request method. Only POST is allowed.'];
    goto output;
}

// --- 2. Input Validation and Sanitization ---
$name = $data['name'] ?? '';
$price = $data['price'] ?? 0;
$description = $data['description'] ?? '';
$image_url = $data['image_url'] ?? '';

if (empty($name) || empty($description) || empty($image_url) || !is_numeric($price)) {
    http_response_code(400); 
    $response = ['status' => 'error', 'message' => 'Missing or invalid product data (name, description, image URL, or price).'];
    goto output;
}

$name = htmlspecialchars(trim($name), ENT_QUOTES, 'UTF-8');
$description = htmlspecialchars(trim($description), ENT_QUOTES, 'UTF-8');
$image_url = filter_var(trim($image_url), FILTER_SANITIZE_URL);
$price = (float)$price; 

// --- 3. Secure Database Insertion ---
$stmt = $conn->prepare("INSERT INTO products (name, price, description, image_url) VALUES (?, ?, ?, ?)");

if ($stmt) {

    $bind_type = "sdss"; 
    
    if (!$stmt->bind_param($bind_type, $name, $price, $description, $image_url)) {
        http_response_code(500);
        $response = ['status' => 'error', 'message' => 'Bind parameter failed: ' . $stmt->error];
    } elseif ($stmt->execute()) {
        http_response_code(201); 
        $response = [
            'status' => 'success', 
            'message' => 'Product created successfully.',
            'product_id' => $conn->insert_id 
        ];
    } else {
        error_log("Database Execution Error in createProduct.php: " . $stmt->error);
        $response = ['status' => 'error', 'message' => 'Database execution failed.'];
    }
    $stmt->close();
} else {
    http_response_code(500); 
    error_log("Database Prepare Error in createProduct.php: " . $conn->error);
    $response = ['status' => 'error', 'message' => 'Internal server error: failed to prepare query.'];
}

output:
$conn->close();
echo json_encode($response);
?>