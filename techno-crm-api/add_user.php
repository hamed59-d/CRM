<?php
require_once __DIR__ . '/db.php';

$payload = json_decode(file_get_contents('php://input'), true);

$nom = trim($payload['nom'] ?? '');
$prenom = trim($payload['prenom'] ?? '');
$email = trim($payload['email'] ?? '');
$role = trim($payload['role'] ?? 'User');
$activity = trim($payload['activity'] ?? '');
$actif = isset($payload['actif']) ? (int) $payload['actif'] : 1;

if ($nom === '' || $prenom === '' || $email === '') {
    http_response_code(422);
    echo json_encode([
        "success" => false,
        "message" => "Nom, prénom and email are required.",
    ]);
    exit;
}

$check = $conn->prepare("SELECT id FROM users WHERE email = ? LIMIT 1");
$check->bind_param("s", $email);
$check->execute();
$existing = $check->get_result()->fetch_assoc();

if ($existing) {
    http_response_code(409);
    echo json_encode([
        "success" => false,
        "message" => "This email already exists.",
    ]);
    exit;
}

$stmt = $conn->prepare("INSERT INTO users (nom, prenom, role, email, actif, activity) VALUES (?, ?, ?, ?, ?, ?)");
$stmt->bind_param("ssssis", $nom, $prenom, $role, $email, $actif, $activity);

if (!$stmt->execute()) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Insert failed: " . $stmt->error,
    ]);
    exit;
}

echo json_encode([
    "success" => true,
    "id" => $stmt->insert_id,
    "message" => "User created successfully.",
]);
