<?php

// 1. Allow access from ANY origin (The wildcard *)
header("Access-Control-Allow-Origin: *");

// 2. Set the content type to JSON
header("Content-Type: application/json; charset=UTF-8");

// 3. Allow specific methods
header("Access-Control-Allow-Methods: OPTIONS,GET,POST,PUT,DELETE");

// 4. Set the max age for the preflight cache (1 hour)
header("Access-Control-Max-Age: 3600");

// 5. Allow standard headers (Content-Type is crucial for POST requests)
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

// 6. Handle the Preflight (OPTIONS) request immediately
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    
    http_response_code(200);
    exit();
}
?>