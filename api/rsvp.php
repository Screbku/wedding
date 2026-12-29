<?php
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

$name     = trim($_POST['name'] ?? '');
$attending = $_POST['attending'] ?? '';
$guests   = (int)($_POST['guests'] ?? 1);
$comment  = trim($_POST['comment'] ?? '');

if ($name === '' || !in_array($attending, ['yes', 'no'], true)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Проверьте поля формы']);
    exit;
}

$guests = max(1, min(10, $guests));

$dataDir = __DIR__ . '/../store';
if (!is_dir($dataDir)) {
    mkdir($dataDir, 0775, true);
}

$file = $dataDir . '/rsvp.json';
$list = [];
if (file_exists($file)) {
    $raw = file_get_contents($file);
    $list = json_decode($raw, true) ?: [];
}

$list[] = [
    'name' => $name,
    'attending' => $attending,
    'guests' => $attending === 'yes' ? $guests : 0,
    'comment' => $comment,
    'date' => date('c'),
    'ip' => $_SERVER['REMOTE_ADDR'] ?? '',
];

$fp = fopen($file, 'c+');
if ($fp && flock($fp, LOCK_EX)) {
    ftruncate($fp, 0);
    rewind($fp);
    fwrite($fp, json_encode($list, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT));
    fflush($fp);
    flock($fp, LOCK_UN);
    fclose($fp);
    echo json_encode(['ok' => true]);
} else {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Не удалось сохранить']);
}