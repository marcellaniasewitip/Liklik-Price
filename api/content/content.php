<?php
// FILE LOCATION: content/content.php (based on api.ts path)

// 1. Set JSON Header IMMEDIATELY
header('Content-Type: application/json');

// Function to handle errors and exit gracefully with a JSON response
function sendJsonError(string $message, int $httpCode = 500) {
    http_response_code($httpCode);
    $response = [
        'status' => 'error',
        'message' => $message,
        'data' => null // Use 'data' key for compatibility with usePageContent.ts
    ];
    echo json_encode($response);
    exit;
}

// Include required files
require_once('../includes/cors.php'); // Path relative to content/content.php
require_once('../includes/db_config.php'); // Path relative to content/content.php

// 2. Check for database connection failure from db_config.php
if ($conn === null) {
    $error_detail = $GLOBALS['DB_CONNECTION_ERROR'] ?? 'Unknown database connection failure.';
    sendJsonError("Database connection failed: " . $error_detail, 500);
}

// Initialize the response array
$response = array(
    'status' => 'success',
    'data' => null // Initialize data as null
);

// 3. Check for required GET parameter
if (!isset($_GET['page_key']) || empty($_GET['page_key'])) {
    sendJsonError('Missing page_key parameter in the request.', 400);
}

$page_key = $_GET['page_key'];

try {
    // 4. Prepared statement for secure querying
    // Note: SELECT page_key is useful for the frontend object.
    $sql = "SELECT page_key, title, body, last_updated FROM page_content WHERE page_key = ? LIMIT 1"; 
    
    if ($stmt = $conn->prepare($sql)) {
        
        $stmt->bind_param("s", $page_key); 
        $stmt->execute();
        $result = $stmt->get_result();
        
        if ($result->num_rows > 0) {
            // Success: Content found
            $content_data = $result->fetch_assoc();
            
            $response['status'] = 'success';
            $response['data'] = $content_data; // Using 'data' key
            http_response_code(200);
            
        } else {
            // Content not found - Send 200/Success but with null data
            $response['status'] = 'success';
            $response['data'] = null; // Data is null, hook uses fallback
            $response['message'] = 'No content found for key: ' . $page_key; // Provide a clear message
            http_response_code(200);
        }
        $stmt->close();

    } else {
        // SQL Prepare Error
        error_log("Database Prepare Error in content.php: " . $conn->error);
        sendJsonError('Internal Server Error: Could not prepare database query.', 500);
    }
} catch (Throwable $e) {
    // Catch any other unexpected PHP errors during execution
    error_log("Content Fetch Critical Error: " . $e->getMessage());
    sendJsonError('An unexpected server error occurred during content fetching.', 500);
}


$conn->close();
// 5. Final output of the JSON response
echo json_encode($response);
?>