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
if ($_SERVER['REQUEST_METHOD'] !== 'POST' && $_SERVER['REQUEST_METHOD'] !== 'PUT') {
    http_response_code(405); 
    $response = ['status' => 'error', 'message' => 'Invalid request method. POST/PUT is expected.'];
    goto output;
}

// --- 2. Input Validation and Sanitization ---
$product_id = $data['product_id'] ?? null;
$name = $data['name'] ?? '';
$price = $data['price'] ?? 0;
$description = $data['description'] ?? '';
$image_url = $data['image_url'] ?? '';

if (empty($product_id) || empty($name) || empty($description) || empty($image_url) || !is_numeric($price)) {
    http_response_code(400); 
    $response = ['status' => 'error', 'message' => 'Missing product ID or complete data for update.'];
    goto output;
}

// Type coercion and sanitation
$product_id = (int)$product_id;
$name = htmlspecialchars(trim($name), ENT_QUOTES, 'UTF-8');
$description = htmlspecialchars(trim($description), ENT_QUOTES, 'UTF-8');
$image_url = filter_var(trim($image_url), FILTER_SANITIZE_URL);
$price = (float)$price; 

// --- 3. Secure Database Update ---
$sql = "UPDATE products SET name = ?, price = ?, description = ?, image_url = ?, last_updated = NOW() WHERE product_id = ?";
$stmt = $conn->prepare($sql);
 
if ($stmt) {
    $bind_type = "sdssi";
    
    if (!$stmt->bind_param($bind_type, $name, $price, $description, $image_url, $product_id)) {
        http_response_code(500);
        $response = ['status' => 'error', 'message' => 'Bind parameter failed: ' . $stmt->error];
    } elseif ($stmt->execute()) {
        if ($stmt->affected_rows > 0) {
            http_response_code(200); 
            $response = ['status' => 'success', 'message' => "Product ID $product_id updated successfully."];
        } else {          
            http_response_code(200);
            $response = ['status' => 'success', 'message' => "Product ID $product_id not found or no new changes made."];
        }
    } else {
        http_response_code(500); 
        error_log("Database Execution Error in updateProduct.php: " . $stmt->error);
        $response = ['status' => 'error', 'message' => 'Database execution failed.'];
    }
    $stmt->close();
} else {
    http_response_code(500); 
    error_log("Database Prepare Error in updateProduct.php: " . $conn->error);
    $response = ['status' => 'error', 'message' => 'Internal server error: failed to prepare query.'];
}

output:
$conn->close();
echo json_encode($response);
?>