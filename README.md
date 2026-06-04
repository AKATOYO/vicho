# Aplicación web de comunicación móvil

## Descripción
Esta aplicación web permite a los usuarios conectarse mediante teléfonos móviles o navegadores de escritorio para realizar videollamadas, intercambiar documentos y enviar/recibir mensajes de texto en tiempo real.

## Tecnologías utilizadas
- **Interfaz de usuario:** HTML5, CSS3, JavaScript (ES6+)
- **Comunicación en tiempo real:** WebRTC (para vídeo/audio), WebSocket (para mensajería y señalización)
- **Transferencia de archivos:** Canales de datos WebRTC o API HTTP para subir/descargar documentos

## Cómo usarla
1. **Configurar el servidor:** Debe ejecutar un servidor de señalización (por ejemplo, usando Node.js y Socket.io) para intercambiar ofertas/respuestas WebRTC y enrutar mensajes.

2. **Abrir la aplicación:** Abra el archivo `index.html` en el navegador de su teléfono móvil (Chrome, Safari, etc.) o en su ordenador.

3. **Conectarse a una sala:** Introduzca el ID de la sala y su nombre de usuario. Comparte el ID de la sala con la persona con la que deseas comunicarte.

4. **Videollamada:** Una vez que ambos usuarios estén en la sala, la conexión WebRTC se establecerá automáticamente. Concede los permisos de cámara y micrófono cuando se te solicite.

5. **Enviar mensajes:** Escribe tu mensaje en el chat y pulsa «Enviar». Los mensajes se entregan en tiempo real mediante WebSocket.

6. **Intercambiar documentos:** Haz clic en el botón «Adjuntar documento», selecciona un archivo de tu dispositivo móvil y envíalo. El destinatario podrá descargarlo directamente.

## Ejecución local
1. Inicia tu servidor de señalización backend.

2. Sirve los archivos frontend usando un servidor local (por ejemplo, la extensión Live Server para VS Code o `http-server` a través de npm).

3. Accede a `http://localhost:8080` en tus dispositivos.


--------------------------------------------------------------------------------


# Mobile Communication Web App

## Description
This web application enables users to connect via mobile phones or desktop browsers to perform video calls, exchange documents, and send/receive real-time text messages.

## Technologies Used
- **Frontend:** HTML5, CSS3, JavaScript (ES6+)
- **Real-Time Communication:** WebRTC (for video/audio), WebSocket (for messaging and signaling)
- **File Transfer:** WebRTC Data Channels or HTTP fetch API for document uploads/downloads

## How to Use
1. **Setup the Server:** You must run a signaling server (e.g., using Node.js and Socket.io) to exchange WebRTC offers/answers and route messages.
2. **Open the App:** Open the `index.html` file on your mobile phone's browser (Chrome, Safari, etc.) or desktop.
3. **Connect to a Room:** Enter a Room ID and your Username. Share the Room ID with the person you want to communicate with.
4. **Video Call:** Once both users are in the room, the WebRTC peer connection will establish automatically. Grant camera and microphone permissions when prompted.
5. **Send Messages:** Type your message in the chat input and press "Send". Messages are delivered in real-time via WebSocket.
6. **Exchange Documents:** Click the "Attach Document" button, select a file from your mobile device, and send it. The recipient can download the file directly.

## Running Locally
1. Start your backend signaling server.
2. Serve the frontend files using a local server (e.g., Live Server extension for VS Code, or `http-server` via npm).
3. Navigate to `http://localhost:8080` on your devices.





















