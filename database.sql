-- =========================================================================
-- Esquema MySQL de referencia para la base de datos `deportistas`
-- Compatible con conexion.php (PDO / MySQLi)
-- Nota: Para uso offline en tablet (PWA), la app guarda en el dispositivo
-- con LocalStorage + Respaldo JSON. Usa este script solo si deseas conectar
-- un servidor PHP + MySQL en el futuro.
-- =========================================================================

CREATE DATABASE IF NOT EXISTS deportistas
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE deportistas;

CREATE TABLE IF NOT EXISTS deportistas (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    apellidos VARCHAR(100) NOT NULL,
    tipo_identificacion VARCHAR(10) NOT NULL,
    numero_identificacion VARCHAR(30) NOT NULL UNIQUE,
    fecha_nacimiento DATE NOT NULL,
    eps VARCHAR(100) DEFAULT NULL,
    fecha_ingreso DATE NOT NULL,
    fecha_retiro DATE DEFAULT NULL,
    categoria VARCHAR(50) NOT NULL,
    sede VARCHAR(100) NOT NULL,
    direccion VARCHAR(200) DEFAULT NULL,
    estado ENUM('activo', 'inactivo') NOT NULL DEFAULT 'activo',
    -- Datos del Acudiente
    acudiente_nombre VARCHAR(150) NOT NULL,
    acudiente_parentesco VARCHAR(50) NOT NULL,
    acudiente_tipo_id VARCHAR(10) NOT NULL,
    acudiente_num_id VARCHAR(30) NOT NULL,
    acudiente_celular VARCHAR(15) NOT NULL,
    acudiente_email VARCHAR(150) NOT NULL,
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    actualizado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS transacciones (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    fecha DATE NOT NULL,
    descripcion VARCHAR(255) NOT NULL,
    categoria VARCHAR(80) NOT NULL,
    tipo ENUM('ingreso', 'egreso') NOT NULL,
    monto DECIMAL(12, 2) NOT NULL,
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS campeonatos (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(180) NOT NULL,
    fecha DATE NOT NULL,
    lugar VARCHAR(150) NOT NULL,
    categoria VARCHAR(100) NOT NULL,
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS campeonato_inscripciones (
    campeonato_id BIGINT UNSIGNED NOT NULL,
    deportista_id BIGINT UNSIGNED NOT NULL,
    inscrito_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (campeonato_id, deportista_id),
    FOREIGN KEY (campeonato_id) REFERENCES campeonatos(id) ON DELETE CASCADE,
    FOREIGN KEY (deportista_id) REFERENCES deportistas(id) ON DELETE CASCADE
);
