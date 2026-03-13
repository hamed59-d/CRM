<?php
require_once __DIR__ . '/db.php';

$payload = json_decode(file_get_contents('php://input'), true);

$id = isset($payload['id']) ? (int) $payload['id'] : 0;
$nom = trim($payload['nom'] ?? '');
$prenom = trim($payload['prenom'] ?? '');
$email = trim($payload['email'] ?? '');
$role = trim($payload['role'] ?? 'User');
$activity = trim($payload['activity'] ?? '');
$actif = isset($payload['actif']) ? (int) $payload['actif'] : 1;

if ($id <= 0 || $nom === '' || $prenom === '' || $email === '') {
    http_response_code(422);
    echo json_encode([
        "success" => false,
        "message" => "id, nom, prénom and email are required.",
    ]);
    exit;
}

$check = $conn->prepare("SELECT id FROM users WHERE email = ? AND id <> ? LIMIT 1");
$check->bind_param("si", $email, $id);
$check->execute();
$existing = $check->get_result()->fetch_assoc();

if ($existing) {
    http_response_code(409);
    echo json_encode([
        "success" => false,
        "message" => "Another user already uses this email.",
    ]);
    exit;
}

$stmt = $conn->prepare("UPDATE users SET nom = ?, prenom = ?, role = ?, email = ?, actif = ?, activity = ? WHERE id = ?");
$stmt->bind_param("ssssisi", $nom, $prenom, $role, $email, $actif, $activity, $id);

if (!$stmt->execute()) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Update failed: " . $stmt->error,
    ]);
    exit;
}

echo json_encode([
    "success" => true,
    "message" => "User updated successfully.",
]);
