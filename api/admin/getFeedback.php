<?php

// 1. Define the required role BEFORE including the middleware
define('REQUIRED_ROLE', 'admin'); 

require_once('../includes/cors.php');
require_once('../includes/db_config.php'); 
require_once('../includes/auth_middleware.php'); 

http_response_code(200);
$response = array('status' => 'error', 'message' => 'An unknown error occurred.');


// --- 2. Secure Database Query using Prepared Statement ---
$sql = "SELECT submission_id, name, email, message, submission_date, is_reviewed 
        FROM contact_submissions 
        ORDER BY is_reviewed ASC, submission_date DESC"; 

if ($stmt = $conn->prepare($sql)) {
    if ($stmt->execute()) {
        $result = $stmt->get_result();
        $messages = [];
        while ($row = $result->fetch_assoc()) {
            $messages[] = $row;
        }
        
        $response = ['status' => 'success', 'data' => $messages];
    } else {
        http_response_code(500); 
        error_log("Database Execute Error in getFeedback.php: " . $stmt->error);
        $response['message'] = 'Database execution failed.';
    }
    
    $stmt->close();
} else {
    http_response_code(500); 
    error_log("Database Prepare Error in getFeedback.php: " . $conn->error);
    $response['message'] = 'Internal server error: failed to prepare query.';
}

$conn->close();
echo json_encode($response);
?>