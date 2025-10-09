<?php
// Simular ambiente web para teste
$_SERVER['REQUEST_METHOD'] = 'POST';

// Capturar input
$testInput = '{"url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ"}';

// Simular php://input
$tempFile = tmpfile();
fwrite($tempFile, $testInput);
rewind($tempFile);

// Redirecionar php://input para nosso arquivo temporário
stream_wrapper_unregister('php');
stream_wrapper_register('php', 'TestPhpStream');

class TestPhpStream {
    private $position = 0;
    private $data = '';
    
    public function stream_open($path, $mode, $options, &$opened_path) {
        $this->data = '{"url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ"}';
        return true;
    }
    
    public function stream_read($count) {
        $ret = substr($this->data, $this->position, $count);
        $this->position += strlen($ret);
        return $ret;
    }
    
    public function stream_eof() {
        return $this->position >= strlen($this->data);
    }
    
    public function stream_stat() {
        return array();
    }
}

// Incluir o arquivo info.php
include 'info.php';
?>
