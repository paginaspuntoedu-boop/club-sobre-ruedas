<?php
// Configuración de la base de datos
$host = "localhost";
$user = "root";
$password = "";
$dbname = "deportistas";

try {
    // Conexión usando PDO (Recomendado por seguridad y flexibilidad)
    $conexion = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $user, $password);
    
    // Configurar PDO para que lance excepciones en caso de error
    $conexion->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    // Opcional: Desactivar emulación de consultas preparadas
    $conexion->setAttribute(PDO::ATTR_EMULATE_PREPARES, false);
    
} catch (PDOException $e) {
    // Si la conexión falla, mostrar el error
    die("Error de conexión a la base de datos: " . $e->getMessage());
}

/*
// =========================================================================
// MÉTODOS ALTERNATIVOS DE CONEXIÓN (Descomenta si prefieres usar MySQLi)
// =========================================================================

// Opción A: MySQLi Orientado a Objetos
$conn = new mysqli($host, $user, $password, $dbname);
if ($conn->connect_error) {
    die("Error de conexión: " . $conn->connect_error);
}
$conn->set_charset("utf8");

// Opción B: MySQLi Procedimental
$link = mysqli_connect($host, $user, $password, $dbname);
if (!$link) {
    die("Error de conexión: " . mysqli_connect_error());
}
mysqli_set_charset($link, "utf8");
*/
?>
