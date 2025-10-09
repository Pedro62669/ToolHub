<?php
require_once __DIR__ . '/../cache/CacheManager.php';

class ToolService {
    private $dataFile;
    private $mockData;
    private $cache;

    public function __construct() {
        $this->dataFile = __DIR__ . '/data/tools.json';
        $this->cache = new CacheManager();
        $this->mockData = [
            [
                'id' => '1',
                'name' => 'Visual Studio Code',
                'description' => 'Editor de código moderno e extensível da Microsoft',
                'category' => 'development',
                'downloadUrl' => 'https://code.visualstudio.com/download',
                'tags' => ['editor', 'microsoft', 'gratuito'],
                'isPopular' => true,
                'createdAt' => '2024-01-15'
            ],
            [
                'id' => '2',
                'name' => 'Figma',
                'description' => 'Ferramenta de design colaborativo para interface e prototipagem',
                'category' => 'design',
                'downloadUrl' => 'https://figma.com/downloads/',
                'tags' => ['design', 'ui/ux', 'colaborativo'],
                'isPopular' => true,
                'createdAt' => '2024-01-20'
            ],
            [
                'id' => '3',
                'name' => 'Notion',
                'description' => 'Workspace tudo-em-um para notas, docs, wikis e gerenciamento de projetos',
                'category' => 'productivity',
                'downloadUrl' => 'https://notion.so/desktop',
                'tags' => ['produtividade', 'notas', 'organização'],
                'isPopular' => true,
                'createdAt' => '2024-01-25'
            ],
            [
                'id' => '4',
                'name' => 'Discord',
                'description' => 'Plataforma de comunicação para comunidades e equipes',
                'category' => 'communication',
                'downloadUrl' => 'https://discord.com/download',
                'tags' => ['chat', 'comunidade', 'voz'],
                'isPopular' => false,
                'createdAt' => '2024-02-01'
            ],
            [
                'id' => '5',
                'name' => 'Git',
                'description' => 'Sistema de controle de versão distribuído',
                'category' => 'development',
                'downloadUrl' => 'https://git-scm.com/downloads',
                'tags' => ['versionamento', 'desenvolvimento', 'cli'],
                'isPopular' => false,
                'createdAt' => '2024-02-05'
            ],
            [
                'id' => '6',
                'name' => 'OBS Studio',
                'description' => 'Software gratuito para gravação e streaming de vídeo',
                'category' => 'productivity',
                'downloadUrl' => 'https://obsproject.com/download',
                'tags' => ['streaming', 'gravação', 'vídeo'],
                'isPopular' => false,
                'createdAt' => '2024-02-10'
            ]
        ];

        // Ensure data directory exists
        $dataDir = dirname($this->dataFile);
        if (!is_dir($dataDir)) {
            mkdir($dataDir, 0755, true);
        }

        // Initialize with mock data if file doesn't exist
        if (!file_exists($this->dataFile)) {
            $this->saveTools($this->mockData);
        }
    }

    public function getAllTools() {
        return $this->loadTools();
    }

    public function getToolById($id) {
        $tools = $this->loadTools();
        foreach ($tools as $tool) {
            if ($tool['id'] === $id) {
                return $tool;
            }
        }
        return null;
    }

    public function createTool($data) {
        // Validate required fields
        $required = ['name', 'description', 'category', 'downloadUrl'];
        foreach ($required as $field) {
            if (empty($data[$field])) {
                return [
                    'success' => false,
                    'message' => "Campo '{$field}' é obrigatório"
                ];
            }
        }

        // Validate URL
        if (!filter_var($data['downloadUrl'], FILTER_VALIDATE_URL)) {
            return [
                'success' => false,
                'message' => 'URL de download inválida'
            ];
        }

        // Validate category
        $validCategories = ['development', 'design', 'productivity', 'communication', 'system'];
        if (!in_array($data['category'], $validCategories)) {
            return [
                'success' => false,
                'message' => 'Categoria inválida'
            ];
        }

        $tools = $this->loadTools();
        
        // Generate new ID
        $maxId = 0;
        foreach ($tools as $tool) {
            $maxId = max($maxId, intval($tool['id']));
        }
        
        $newTool = [
            'id' => strval($maxId + 1),
            'name' => trim($data['name']),
            'description' => trim($data['description']),
            'category' => $data['category'],
            'downloadUrl' => $data['downloadUrl'],
            'tags' => isset($data['tags']) ? $data['tags'] : [],
            'isPopular' => isset($data['isPopular']) ? (bool)$data['isPopular'] : false,
            'createdAt' => date('Y-m-d')
        ];

        array_unshift($tools, $newTool);
        $this->saveTools($tools);

        return [
            'success' => true,
            'message' => 'Ferramenta criada com sucesso',
            'data' => $newTool
        ];
    }

    public function updateTool($id, $data) {
        $tools = $this->loadTools();
        $toolIndex = -1;
        
        foreach ($tools as $index => $tool) {
            if ($tool['id'] === $id) {
                $toolIndex = $index;
                break;
            }
        }

        if ($toolIndex === -1) {
            return [
                'success' => false,
                'message' => 'Ferramenta não encontrada'
            ];
        }

        // Validate URL if provided
        if (isset($data['downloadUrl']) && !filter_var($data['downloadUrl'], FILTER_VALIDATE_URL)) {
            return [
                'success' => false,
                'message' => 'URL de download inválida'
            ];
        }

        // Validate category if provided
        if (isset($data['category'])) {
            $validCategories = ['development', 'design', 'productivity', 'communication', 'system'];
            if (!in_array($data['category'], $validCategories)) {
                return [
                    'success' => false,
                    'message' => 'Categoria inválida'
                ];
            }
        }

        // Update tool data
        $updatedTool = $tools[$toolIndex];
        
        if (isset($data['name'])) $updatedTool['name'] = trim($data['name']);
        if (isset($data['description'])) $updatedTool['description'] = trim($data['description']);
        if (isset($data['category'])) $updatedTool['category'] = $data['category'];
        if (isset($data['downloadUrl'])) $updatedTool['downloadUrl'] = $data['downloadUrl'];
        if (isset($data['tags'])) $updatedTool['tags'] = $data['tags'];
        if (isset($data['isPopular'])) $updatedTool['isPopular'] = (bool)$data['isPopular'];

        $tools[$toolIndex] = $updatedTool;
        $this->saveTools($tools);

        return [
            'success' => true,
            'message' => 'Ferramenta atualizada com sucesso',
            'data' => $updatedTool
        ];
    }

    public function deleteTool($id) {
        $tools = $this->loadTools();
        $filteredTools = array_filter($tools, function($tool) use ($id) {
            return $tool['id'] !== $id;
        });

        if (count($filteredTools) === count($tools)) {
            return [
                'success' => false,
                'message' => 'Ferramenta não encontrada'
            ];
        }

        $this->saveTools(array_values($filteredTools));

        return [
            'success' => true,
            'message' => 'Ferramenta removida com sucesso'
        ];
    }

    public function resetToMockData() {
        $this->saveTools($this->mockData);
        return [
            'success' => true,
            'message' => 'Dados restaurados com sucesso',
            'data' => $this->mockData
        ];
    }

    public function getCategories() {
        return [
            [
                'id' => 'development',
                'name' => 'Desenvolvimento',
                'icon' => '💻',
                'color' => 'hsl(37, 100%, 44%)'
            ],
            [
                'id' => 'design',
                'name' => 'Design',
                'icon' => '🎨',
                'color' => 'hsl(81, 88%, 44%)'
            ],
            [
                'id' => 'productivity',
                'name' => 'Produtividade',
                'icon' => '⚡',
                'color' => 'hsl(54, 100%, 44%)'
            ],
            [
                'id' => 'communication',
                'name' => 'Comunicação',
                'icon' => '💬',
                'color' => 'hsl(21, 100%, 45%)'
            ],
            [
                'id' => 'system',
                'name' => 'Sistema',
                'icon' => '🔧',
                'color' => 'hsl(123, 47%, 33%)'
            ]
        ];
    }

    private function loadTools() {
        // Tentar carregar do cache primeiro
        $cachedTools = $this->cache->get('tools_data');
        if ($cachedTools !== null) {
            return $cachedTools;
        }
        
        // Se não estiver no cache, carregar do arquivo
        if (!file_exists($this->dataFile)) {
            $tools = $this->mockData;
        } else {
            $content = file_get_contents($this->dataFile);
            $tools = json_decode($content, true) ?: $this->mockData;
        }
        
        // Armazenar no cache por 1 hora
        $this->cache->set('tools_data', $tools, 3600);
        
        return $tools;
    }

    private function saveTools($tools) {
        $json = json_encode($tools, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
        
        // Check if directory is writable
        $dataDir = dirname($this->dataFile);
        if (!is_writable($dataDir)) {
            error_log("Directory not writable: $dataDir");
            return false;
        }
        
        // Check if file exists and is writable, or if we can create it
        if (file_exists($this->dataFile) && !is_writable($this->dataFile)) {
            error_log("File not writable: " . $this->dataFile);
            return false;
        }
        
        $result = file_put_contents($this->dataFile, $json);
        
        if ($result === false) {
            error_log("Failed to write to: " . $this->dataFile);
        } else {
            // Invalidar cache após salvar com sucesso
            $this->cache->delete('tools_data');
        }
        
        return $result !== false;
    }
}

?>
