<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once 'db.php'; // this defines $conn

$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
    echo json_encode([
        "success" => false,
        "message" => "No data received"
    ]);
    exit;
}

/* Frontend fields from your React form */
$nom = trim($data['nom'] ?? '');
$prenom = trim($data['prenom'] ?? '');
$telephone = trim($data['telephone'] ?? '');
$adresse_complete = trim($data['adresse_complete'] ?? '');
$code_postal = trim($data['code_postal'] ?? '');
$date_installation = !empty($data['date_installation']) ? $data['date_installation'] : null;
$entreprise_installatrice = trim($data['entreprise_installatrice'] ?? '');
$derniere_date_maintenance = !empty($data['derniere_date_maintenance']) ? $data['derniere_date_maintenance'] : null;
$date_rendez_vous = !empty($data['date_rendez_vous']) ? $data['date_rendez_vous'] : null;
$ville = trim($data['ville'] ?? '');
$commentaire = trim($data['commentaire'] ?? '');
$user_id = isset($data['user_id']) && $data['user_id'] !== '' ? (int)$data['user_id'] : null;

/* Required DB fields */
if ($nom === '' || $prenom === '') {
    echo json_encode([
        "success" => false,
        "message" => "Les champs nom et prenom sont obligatoires."
    ]);
    exit;
}

$sql = "INSERT INTO prospects (
    nom,
    prenom,
    telephone,
    adresse_complete,
    code_postal,
    date_installation,
    entreprise_installatrice,
    derniere_date_maintenance,
    date_rendez_vous,
    ville,
    user_id,
    commentaire
) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";

$stmt = $conn->prepare($sql);

if (!$stmt) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Prepare failed: " . $conn->error
    ]);
    exit;
}

/*
s = string
i = integer

We pass nullable strings as variables.
*/
$telephoneParam = ($telephone !== '') ? $telephone : null;
$adresseParam = ($adresse_complete !== '') ? $adresse_complete : null;
$codePostalParam = ($code_postal !== '') ? $code_postal : null;
$entrepriseParam = ($entreprise_installatrice !== '') ? $entreprise_installatrice : null;
$villeParam = ($ville !== '') ? $ville : null;
$commentaireParam = ($commentaire !== '') ? $commentaire : null;

$stmt->bind_param(
    "ssssssssssis",
    $nom,
    $prenom,
    $telephoneParam,
    $adresseParam,
    $codePostalParam,
    $date_installation,
    $entrepriseParam,
    $derniere_date_maintenance,
    $date_rendez_vous,
    $villeParam,
    $user_id,
    $commentaireParam
);

if ($stmt->execute()) {
    echo json_encode([
        "success" => true,
        "message" => "Prospect added successfully",
        "id" => $stmt->insert_id
    ]);
} else {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Execute failed: " . $stmt->error
    ]);
}

$stmt->close();
$conn->close();