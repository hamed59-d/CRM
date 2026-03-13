<?php
require_once __DIR__ . '/db.php';

$payload = json_decode(file_get_contents('php://input'), true);
$email = trim($payload['email'] ?? '');

if ($email === '') {
    http_response_code(422);
    echo json_encode([
        "success" => false,
        "message" => "Email is required.",
    ]);
    exit;
}

$stmt = $conn->prepare("SELECT id, nom, prenom, role, email, actif, activity, created_at FROM users WHERE email = ? LIMIT 1");
$stmt->bind_param("s", $email);
$stmt->execute();
$result = $stmt->get_result();
$user = $result->fetch_assoc();

if (!$user) {
    http_response_code(404);
    echo json_encode([
        "success" => false,
        "message" => "No account found for this email.",
    ]);
    exit;
}

if ((int) $user['actif'] !== 1) {
    http_response_code(403);
    echo json_encode([
        "success" => false,
        "message" => "This account is inactive.",
    ]);
    exit;
}

echo json_encode([
    "success" => true,
    "user" => $user,
]);
