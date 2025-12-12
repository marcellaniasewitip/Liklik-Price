<?php

// 1. Define the required role BEFORE including the middleware
define('REQUIRED_ROLE', 'admin'); 

require_once('../../includes/cors.php');
require_once('../../includes/db_config.php'); 
require_once('../../includes/auth_middleware.php'); 

http_response_code(200); 

$data = json_decode(file_get_contents("php://input"), true);
$response = [];

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405); 
    $response = ['status' => 'error', 'message' => 'Invalid request method. Only POST is allowed.'];
    goto output;
}

// --- 2. Input Validation ---
if (empty($data['product_id']) || !is_numeric($data['product_id'])) {
    http_response_code(400); 
    $response = ['status' => 'error', 'message' => 'Missing or invalid product ID for deletion.'];
    goto output;
}

$product_id = (int)$data['product_id'];

// --- 3. Secure Database Deletion ---
$stmt = $conn->prepare("DELETE FROM products WHERE product_id = ?");

if ($stmt) {
    $stmt->bind_param("i", $product_id);
    
    if ($stmt->execute()) {
        if ($stmt->affected_rows > 0) {
            http_response_code(200); 
            $response = ['status' => 'success', 'message' => "Product ID $product_id deleted successfully."];
        } else {
            http_response_code(404); 
            $response = ['status' => 'error', 'message' => "Product ID $product_id not found."];
        }
    } else {
        http_response_code(500); 
        error_log("Database Execution Error in deleteProduct.php: " . $stmt->error);
        $response = ['status' => 'error', 'message' => 'Database execution failed.'];
    }
    $stmt->close();
} else {
    http_response_code(500); 
    error_log("Database Prepare Error in deleteProduct.php: " . $conn->error);
    $response = ['status' => 'error', 'message' => 'Internal server error: failed to prepare query.'];
}

output:
$conn->close();
echo json_encode($response);
?>