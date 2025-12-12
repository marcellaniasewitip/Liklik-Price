<?php

require_once('../includes/cors.php');
require_once('../includes/db_config.php'); 

// Set default HTTP response code to 200 (OK)
http_response_code(200);

$response = array();

// 1. Prepared Statement for Secure Fetching
$sql = "SELECT product_id, name, price, description, image_url FROM products ORDER BY name ASC";


if ($stmt = $conn->prepare($sql)) {
    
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
        $response['status'] = 'success';
        $response['message'] = 'No products found in the database.';
        $response['data'] = array();
    }
    $stmt->close();
} else {
    http_response_code(500); 
    error_log("Database Prepare Error in fetchProducts.php: " . $conn->error);
    $response['status'] = 'error';
    $response['message'] = 'Internal Server Error: Failed to prepare product query.';
}

$conn->close();
echo json_encode($response);
?>