<?php
require_once __DIR__ . '/db.php';

$sql = "SELECT id, nom, prenom, role, email, actif, activity, created_at FROM users ORDER BY id DESC";
$result = $conn->query($sql);

$users = [];
if ($result) {
    while ($row = $result->fetch_assoc()) {
        $users[] = $row;
    }
}

echo json_encode([
    "success" => true,
    "users" => $users,
]);
