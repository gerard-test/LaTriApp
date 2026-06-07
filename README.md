🇪🇨 La Tri App — Aplicación Móvil con React Native & Expo Go

¡Bienvenido al repositorio de La Tri App! Esta es una aplicación móvil interactiva y sumamente ligera desarrollada como proyecto académico para la materia de Desarrollo Móvil (Junio 2026).

La aplicación rinde homenaje a la Selección Ecuatoriana de Fútbol en su camino hacia el Mundial 2026, enfocándose en la simplicidad de diseño, excelente rendimiento y buenas prácticas utilizando React Native y Expo Go.

📱 Pantallas del Aplicativo

1. Pantalla de Bienvenida (Splash Screen)

Una carta de presentación con una fuerte identidad visual patria:

Fondo: Amarillo vibrante oficial de la bandera de Ecuador (#FFCC00).

Logotipo: El escudo de la Federación Ecuatoriana de Fútbol (FEF) enmarcado dentro de un contenedor circular azul marino de alta precisión estética.

Texto: Leyenda "Ecuador - La Tri" por debajo del logotipo, tal como lo exige la rúbrica.

Navegación Automática: Implementación de un temporizador con un hook useEffect y setTimeout que redirige de manera fluida al Home tras 2.5 segundos de visualización.

2. Pantalla de Inicio (Home Screen)

Diseñada bajo un concepto minimalista y limpio ("sin estrés") enfocado en la usabilidad móvil:

Título Principal: Encabezado elegante en color azul marino que resalta el orgullo nacional.

Imagen Destacada: Escudo representativo de la selección optimizado para pantallas táctiles y navegadores.

Ficha de Datos Técnicos (Rúbrica):

⚽ Confederación: CONMEBOL

📋 Entrenador Actual: Sebastián Beccacece

🏟️ Estadio Sede: Estadio Rodrigo Paz Delgado (Quito)

Interactividad Nativa: Un botón interactivo de aliento que, al ser presionado, ejecuta una alerta nativa del dispositivo (Alert.alert) enviando un mensaje motivacional al usuario.

🛠️ Aspectos Técnicos Destacados

Navegación Nativa Segura: Uso de @react-navigation/stack y @react-navigation/native para transiciones fluidas entre pantallas.

Optimización Multiplataforma: Solución de estilos de sombras mediante la API Platform.select de React Native. Se evitan las advertencias en web/localhost utilizando boxShadow en lugar de propiedades de sombra móviles obsoletas en web.

Estructura Modular Limpia: Código organizado de forma modular, manteniendo las pantallas en archivos independientes y un enrutador central limpio.

📁 Estructura del Proyecto

De acuerdo a la configuración del entorno local de desarrollo, el proyecto cuenta con la siguiente arquitectura de archivos:

LATRIAPP/
├── assets/                          # Recursos estáticos de la app
│   ├── fef_logo.png                 # Logo oficial utilizado en Splash y Home
│   ├── icon.png                     # Icono de la app
│   └── splash-icon.png              # Icono de Splash de Expo
├── screens/                         # Módulos de pantalla individuales
│   ├── SplashScreen.js              # Lógica de bienvenida y temporizador automático
│   └── HomeScreen.js                # Vista de datos e interactividad
├── App.js                           # Enrutador y punto de entrada de la aplicación
├── app.json                         # Configuración global del proyecto Expo
├── package.json                     # Lista de dependencias del proyecto
└── README.md                        # Documentación del repositorio (Este archivo)


🚀 Cómo Ejecutar el Proyecto Localmente

Sigue estos pasos para clonar el repositorio y correr la aplicación en tu computadora utilizando tu celular con Expo Go:

1. Requisitos Previos

Tener instalado Node.js (versión LTS).

Tener la aplicación Expo Go instalada en tu teléfono celular (disponible en Google Play Store y App Store de iOS).

2. Clonar el repositorio

git clone https://github.com/TU-USUARIO/LaTriApp.git
cd LaTriApp


3. Instalar las dependencias

Instala todas las dependencias nativas del proyecto ejecutando:

npm install


4. Iniciar el servidor de Expo

Inicia el servidor Metro Bundler limpiando el caché para asegurar compatibilidad:

npx expo start --clear


5. Vincular con tu celular

En Android: Abre la aplicación Expo Go, presiona la opción "Scan QR Code" y escanea el código QR que se visualiza en tu terminal.

En iOS (iPhone): Abre la aplicación de la Cámara nativa del teléfono, apunta al código QR y presiona el enlace amarillo para abrir el proyecto dentro de Expo Go.

🧑‍💻 Estudiante

Nombre: Christian Tapia

Materia: Programación para dispositivos móviles

Fecha: Junio 2026
