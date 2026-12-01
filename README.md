# Centenarios sobre Ruedas — Club de Patinaje

Plataforma administrativa personal para la gestión del club de patinaje **Centenarios sobre Ruedas**, diseñada para funcionar tanto en navegador web como como **aplicación móvil/tablet Android (`.apk`)** y **PWA offline**.

## Funcionalidades principales

- **Deportistas (Hoja de Vida):** registro y edición de datos del deportista y de su acudiente (en pestañas con validaciones de documento, celular de 10 dígitos y correo), búsqueda, filtros por categoría/estado y ordenamiento por columnas.
- **Módulo Financiero:** control de ingresos y egresos, saldo neto disponible e indicador visual de salud financiera.
- **Campeonatos:** creación de eventos, fechas, sedes e inscripción de deportistas activos.
- **Personalización:** cambio de logo del club desde el panel lateral.
- **Respaldo de datos:** botones **Respaldo** y **Restaurar** para exportar e importar toda la información en formato `.json` (en la app Android el respaldo se guarda directamente en la carpeta **Descargas**).
- **Optimizada para Tablet:** barra de navegación inferior táctil en pantallas verticales y funcionamiento sin conexión.

## Estructura del proyecto

```text
club_patinaje/
├── index.html                  # Interfaz principal (Login, Dashboard y Modales)
├── style.css                   # Estilos y diseño responsive para tablet/móvil
├── app.js                      # Lógica de la aplicación, validaciones y respaldos
├── manifest.json               # Configuración PWA
├── sw.js                       # Service Worker para uso sin conexión
├── archivos/
│   └── logo.png                # Logo del club e ícono de la app
├── conexion.php                # Conexión PDO/MySQL de referencia (opcional)
├── database.sql                # Esquema MySQL de referencia (opcional)
├── android-app/                # Proyecto Android nativo (WebView + puente de respaldos)
└── .github/workflows/
    └── build-apk.yml           # Compilación automática del APK en GitHub Actions
```

## Cómo generar e instalar el `.apk` en tu tablet Android

El repositorio incluye un flujo automático en **GitHub Actions** para compilar el APK en la nube sin instalar Android Studio ni Java en tu PC:

1. Sube este proyecto a un repositorio (recomendado: **privado**) en GitHub.
2. Ve a la pestaña **Actions** y abre la ejecución **"Compilar APK Centenarios sobre Ruedas"**.
3. Al finalizar (~2 minutos), descarga el artefacto **`Centenarios-Sobre-Ruedas-APK`** en la sección **Artifacts**.
4. Descomprime el archivo, pasa `Centenarios-Sobre-Ruedas.apk` a tu tablet Android y tócalo para instalarlo (habilita *"Instalar apps de fuentes desconocidas"* si Android lo solicita).

> También puedes abrir la carpeta `android-app/` directamente en **Android Studio** y compilar desde **Build → Build Bundle(s) / APK(s) → Build APK(s)**.

## Almacenamiento de datos

- **En la tablet / navegador:** todos los registros se guardan de forma local y persistente en el dispositivo (`localStorage`). Usa el botón **Respaldo** periódicamente para guardar una copia `.json` segura.
- **Base de datos MySQL (opcional):** si en el futuro deseas conectar un servidor PHP + MySQL, tienes el esquema listo en `database.sql` y la conexión base en `conexion.php`.

## Acceso

Las credenciales de inicio de sesión y la configuración de la sesión administrativa se administran en `app.js` (función `handleLogin`).
