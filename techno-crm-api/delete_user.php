<?php
require_once __DIR__ . '/db.php';

$payload = json_decode(file_get_contents('php://input'), true);
$id = isset($payload['id']) ? (int) $payload['id'] : 0;

if ($id <= 0) {
    http_response_code(422);
    echo json_encode([
        "success" => false,
        "message" => "A valid user id is required.",
    ]);
    exit;
}

$stmt = $conn->prepare("DELETE FROM users WHERE id = ?");
$stmt->bind_param("i", $id);

if (!$stmt->execute()) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Delete failed: " . $stmt->error,
    ]);
    exit;
}

echo json_encode([
    "success" => true,
    "message" => "User deleted successfully.",
]);
