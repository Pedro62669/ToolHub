<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once 'ToolService.php';

$toolService = new ToolService();
$method = $_SERVER['REQUEST_METHOD'];

// Determine request path relative to this script's directory, supporting both
// clean URLs (/api/tools) and index.php routes (/api/index.php/tools)
$requestUriPath = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH);
$basePath = rtrim(dirname($_SERVER['SCRIPT_NAME']), '/'); // e.g. /ToolHub/api

// Remove base directory from the beginning of the request path
if ($basePath && strpos($requestUriPath, $basePath) === 0) {
    $requestUriPath = substr($requestUriPath, strlen($basePath));
}

// Normalize when the route comes as /index.php/...
if (strpos($requestUriPath, '/index.php') === 0) {
    $requestUriPath = substr($requestUriPath, strlen('/index.php'));
}

// Ensure leading slash
$path = '/' . ltrim($requestUriPath, '/');

// Default route
if ($path === '/' || $path === '') {
    $path = '/tools';
}

try {
    switch ($method) {
        case 'GET':
            if ($path === '/tools' || $path === '/') {
                $tools = $toolService->getAllTools();
                echo json_encode([
                    'success' => true,
                    'data' => $tools
                ]);
            } elseif (preg_match('/^\/tools\/(\d+)$/', $path, $matches)) {
                $tool = $toolService->getToolById($matches[1]);
                if ($tool) {
                    echo json_encode([
                        'success' => true,
                        'data' => $tool
                    ]);
                } else {
                    http_response_code(404);
                    echo json_encode([
                        'success' => false,
                        'message' => 'Ferramenta não encontrada'
                    ]);
                }
            } elseif ($path === '/categories') {
                $categories = $toolService->getCategories();
                echo json_encode([
                    'success' => true,
                    'data' => $categories
                ]);
            } else {
                http_response_code(404);
                echo json_encode([
                    'success' => false,
                    'message' => 'Endpoint não encontrado'
                ]);
            }
            break;

        case 'POST':
            if ($path === '/tools') {
                $input = json_decode(file_get_contents('php://input'), true);
                
                if (!$input) {
                    http_response_code(400);
                    echo json_encode([
                        'success' => false,
                        'message' => 'Dados inválidos'
                    ]);
                    break;
                }

                $result = $toolService->createTool($input);
                
                if ($result['success']) {
                    http_response_code(201);
                    echo json_encode($result);
                } else {
                    http_response_code(400);
                    echo json_encode($result);
                }
            } elseif ($path === '/reset') {
                $result = $toolService->resetToMockData();
                echo json_encode($result);
            } else {
                http_response_code(404);
                echo json_encode([
                    'success' => false,
                    'message' => 'Endpoint não encontrado'
                ]);
            }
            break;

        case 'PUT':
            if (preg_match('/^\/tools\/(\d+)$/', $path, $matches)) {
                $input = json_decode(file_get_contents('php://input'), true);
                
                if (!$input) {
                    http_response_code(400);
                    echo json_encode([
                        'success' => false,
                        'message' => 'Dados inválidos'
                    ]);
                    break;
                }

                $result = $toolService->updateTool($matches[1], $input);
                
                if ($result['success']) {
                    echo json_encode($result);
                } else {
                    http_response_code(400);
                    echo json_encode($result);
                }
            } else {
                http_response_code(404);
                echo json_encode([
                    'success' => false,
                    'message' => 'Endpoint não encontrado'
                ]);
            }
            break;

        case 'DELETE':
            if (preg_match('/^\/tools\/(\d+)$/', $path, $matches)) {
                $result = $toolService->deleteTool($matches[1]);
                
                if ($result['success']) {
                    echo json_encode($result);
                } else {
                    http_response_code(404);
                    echo json_encode($result);
                }
            } else {
                http_response_code(404);
                echo json_encode([
                    'success' => false,
                    'message' => 'Endpoint não encontrado'
                ]);
            }
            break;

        default:
            http_response_code(405);
            echo json_encode([
                'success' => false,
                'message' => 'Método não permitido'
            ]);
            break;
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Erro interno do servidor: ' . $e->getMessage()
    ]);
}
?>
