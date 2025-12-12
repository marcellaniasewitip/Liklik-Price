<?php

require_once('../includes/cors.php');
require_once('../includes/db_config.php'); 

// IMPORTANT SECURITY: Load the secret key securely. 
// For demonstration, we keep the constant but note the risk.
$RECAPTCHA_SECRET_KEY = '6LfW2ycsAAAAAKEo11xqxe9L9pRoBj8CldmqntB1'; 

http_response_code(200);

$response = array();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405); 
    $response = ['status' => 'error', 'message' => 'Invalid request method. Only POST is allowed.'];
    echo json_encode($response);
    exit;
}

$data = json_decode(file_get_contents("php://input"), true);

$name = $data['name'] ?? '';
$email = $data['email'] ?? '';
$message = $data['message'] ?? '';
$recaptchaToken = $data['recaptchaToken'] ?? '';

// --- 1. Basic Server-Side Input Validation (Security) ---
if (empty($name) || empty($email) || empty($message) || empty($recaptchaToken)) {
    http_response_code(400); // Bad Request
    $response = ['status' => 'error', 'message' => 'Missing required fields.'];
    echo json_encode($response);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    $response = ['status' => 'error', 'message' => 'Invalid email format.'];
    echo json_encode($response);
    exit;
}

// Sanitize inputs before using them 
$name = htmlspecialchars(trim($name), ENT_QUOTES, 'UTF-8');
$email = htmlspecialchars(trim($email), ENT_QUOTES, 'UTF-8');
$message = htmlspecialchars(trim($message), ENT_QUOTES, 'UTF-8');

// --- 2. SPAM FILTERING - Verify reCAPTCHA token (Critical Security Step) ---
$recaptcha_url = 'https://www.google.com/recaptcha/api/siteverify';
$verify_url = $recaptcha_url . '?secret=' . urlencode($RECAPTCHA_SECRET_KEY) . '&response=' . urlencode($recaptchaToken);

// Use cURL for better handling of network requests (instead of file_get_contents)
$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, $verify_url);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$verify = curl_exec($ch);
curl_close($ch);

$captcha_response = json_decode($verify, true);

if ($captcha_response === null || !is_array($captcha_response)) {
    http_response_code(500);
    $response = ['status' => 'error', 'message' => 'reCAPTCHA verification system error.'];
    echo json_encode($response);
    exit;
}

if ($captcha_response['success'] === false) {
    http_response_code(403);
    $response = ['status' => 'error', 'message' => 'reCAPTCHA verification failed. Submission blocked.'];
    echo json_encode($response);
    exit;
} 

// reCAPTCHA v3 or Enterprise score check (Security)
$score = $captcha_response['score'] ?? 0;
if ($score < 0.5) {
    http_response_code(403); 
    $response = ['status' => 'error', 'message' => 'Low spam score. Submission blocked.'];
    echo json_encode($response);
    exit;
}

// --- 3. Secure Database Insertion ---
$is_reviewed = 0; 
$submission_date = date('Y-m-d H:i:s'); 

$stmt = $conn->prepare("INSERT INTO contact_submissions (name, email, message, submission_date, is_reviewed) VALUES (?, ?, ?, ?, ?)");

if ($stmt === false) {
    http_response_code(500); 
    error_log("Database Prepare Error in contact.php: " . $conn->error);
    $response = ['status' => 'error', 'message' => 'Internal Server Error.'];
} else {
    $stmt->bind_param("ssssi", $name, $email, $message, $submission_date, $is_reviewed);
    
    if ($stmt->execute()) {
        $response = ['status' => 'success', 'message' => 'Your message has been successfully received. We will be in touch soon.'];
    } else {
        http_response_code(500); 
        error_log("Database Execute Error in contact.php: " . $stmt->error);
        $response = ['status' => 'error', 'message' => 'Database failure during submission.'];
    }
    $stmt->close();
}

$conn->close();
echo json_encode($response);
?>