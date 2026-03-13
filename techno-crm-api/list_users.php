<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Content-Type: application/json");

require_once "db.php";

$stmt = $pdo->query("SELECT * FROM users ORDER BY id DESC");
$rows = $stmt->fetchAll();

echo json_encode([
    "success" => true,
    "data" => $rows
]);
?>