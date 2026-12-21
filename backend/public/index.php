<?php

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

http_response_code(200);

echo json_encode([
    'app' => 'Livro de Receitas API',
    'status' => 'inicial',
    'message' => 'A API está respondendo. Os endpoints serão implementados nas próximas etapas.',
], JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
