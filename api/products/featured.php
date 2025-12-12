<?php

require_once('../includes/cors.php');
require_once('../includes/db_config.php'); 

// Set default HTTP response code to 200 (OK)
http_response_code(200);

$response = array();

// 1. Input Validation and Type Coercion
$limit = isset($_GET['limit']) ? (int)$_GET['limit'] : 3; 

// Ensure limit is reasonable (e.g., max 20 to prevent excessive load)
if ($limit <= 0 || $limit > 20) {
    $limit = 3; 
}


// 2. Prepared Statement for Secure Fetching
$sql = "SELECT product_id, name, price, description, image_url FROM products ORDER BY product_id DESC LIMIT ?";

if ($stmt = $conn->prepare($sql)) {
    $stmt->bind_param("i", $limit); 
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows > 0) {
        $products = array();
        while($row = $result->fetch_assoc()) {
            $products[] = $row;
        }
        $response['status'] = 'success';
        $response['data'] = $products;
    } else {
        // Success, but empty data set (200 OK is fine for empty results)
        $response['status'] = 'success';
        $response['message'] = 'No featured products found.';
        $response['data'] = array();
    }
    $stmt->close();
} else {
    // 500 Internal Server Error (Database failed to prepare)
    http_response_code(500); 
    error_log("Database Prepare Error in featured.php: " . $conn->error);
    $response['status'] = 'error';
    $response['message'] = 'Internal Server Error: Failed to prepare product query.';
}

$conn->close();
echo json_encode($response);
?>