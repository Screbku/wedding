<?php
require __DIR__ . '/config.php';

header('Content-Type: application/json');
echo json_encode([
    'key' => MAP_API_KEY,
    'zags' => ZAGS_COORDS,
    'banquet' => BANQUET_COORDS,
]);