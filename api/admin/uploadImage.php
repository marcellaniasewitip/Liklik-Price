<?php

// 1. Define the required role BEFORE including the middleware
define('REQUIRED_ROLE', 'admin'); 

require_once('../../includes/cors.php');
require_once('../../includes/auth_middleware.php'); 

http_response_code(200);

// Define the directory where images will be saved )
$UPLOAD_DIR_PATH = '../../assets/';
$DB_PATH_PREFIX = '/assets/'; 

$response = ['status' => 'error', 'message' => 'Something went wrong.'];

// Check for correct request method and file presence
if ($_SERVER['REQUEST_METHOD'] !== 'POST' || !isset($_FILES['productImage'])) {
    http_response_code(400);
    $response['message'] = 'Invalid request or no image file received.';
    echo json_encode($response);
    exit;
}

$file = $_FILES['productImage'];

// 2. Check for upload errors
if ($file['error'] !== UPLOAD_ERR_OK) {
    http_response_code(400);
    $response['message'] = 'File upload failed with error code ' . $file['error'] . '.';
    echo json_encode($response);
    exit;
}

// 3. MIME Type Whitelist Check (Critical)
$allowed_types = ['image/jpeg', 'image/png', 'image/webp'];
if (!in_array($file['type'], $allowed_types)) {
    http_response_code(400);
    $response['message'] = 'Invalid file type. Only JPEG, PNG, and WebP are allowed.';
    echo json_encode($response);
    exit;
}

// 4. File Size Limit Check
$max_size = 5 * 1024 * 1024; 
if ($file['size'] > $max_size) { 
    http_response_code(400);
    $response['message'] = 'File size exceeds the ' . round($max_size / 1024 / 1024) . 'MB limit.';
    echo json_encode($response);
    exit;
}

// --- File Naming and Saving ---

// 5. Generate a Secure, Unique Filename
$extension = pathinfo($file['name'], PATHINFO_EXTENSION);
$safe_extension = strtolower($extension);

$new_file_name = uniqid('prod_', true) . '.' . $safe_extension;
$target_file_path = $UPLOAD_DIR_PATH . $new_file_name;

// 6. Move the uploaded file (Security-Critical Function)
if (move_uploaded_file($file['tmp_name'], $target_file_path)) {
    // Success: Construct the path to be stored in the database
    $db_image_path = $DB_PATH_PREFIX . $new_file_name;

    http_response_code(201);
    $response = [
        'status' => 'success', 
        'message' => 'Image uploaded successfully.', 
        'image_path' => $db_image_path 
    ];
} else {
    http_response_code(500); 
    error_log("Failed to move uploaded file: $target_file_path. Check permissions.");
    $response['message'] = 'Server error: Failed to save file. Check directory permissions.';
}

echo json_encode($response);
?>