// Configuration (Replace with your actual WebSocket server URL)
const socket = new WebSocket('ws://localhost:3000');
let localStream;
let peerConnection;

const config = {
    iceServers: [{ urls: 'stun:stun.l.google.com:19302' }]
};

// DOM Elements
const localVideo = document.getElementById('local-video');
const remoteVideo = document.getElementById('remote-video');
const messageContainer = document.getElementById('message-container');
const messageInput = document.getElementById('message-input');
const sendBtn = document.getElementById('send-btn');
const fileInput = document.getElementById('file-input');
const attachBtn = document.getElementById('attach-btn');

// 1. Initialize Media (Video Call)
async function initMedia() {
    try {
        // Request camera and microphone access for mobile
        localStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        localVideo.srcObject = localStream;
        createPeerConnection();
    } catch (error) {
        console.error("Error accessing media devices.", error);
    }
}

// 2. WebRTC Peer Connection
function createPeerConnection() {
    peerConnection = new RTCPeerConnection(config);

    // Add local tracks to the connection
    localStream.getTracks().forEach(track => peerConnection.addTrack(track, localStream));

    // Receive remote tracks
    peerConnection.ontrack = event => {
        remoteVideo.srcObject = event.streams[0];
    };

    // Handle ICE candidates (Send them to the signaling server)
    peerConnection.onicecandidate = event => {
        if (event.candidate) {
            socket.send(JSON.stringify({ type: 'candidate', candidate: event.candidate }));
        }
    };
}

// 3. WebSocket Signaling & Messaging
socket.onmessage = async (message) => {
    const data = JSON.parse(message.data);

    if (data.type === 'message') {
        appendMessage(data.text, false);
    } else if (data.type === 'file') {
        appendMessage(`📄 Document received: <a href="${data.url}" download>${data.name}</a>`, false, true);
    } else if (data.type === 'offer') {
        if (!peerConnection) createPeerConnection();
        await peerConnection.setRemoteDescription(new RTCSessionDescription(data.offer));
        const answer = await peerConnection.createAnswer();
        await peerConnection.setLocalDescription(answer);
        socket.send(JSON.stringify({ type: 'answer', answer }));
    } else if (data.type === 'answer') {
        await peerConnection.setRemoteDescription(new RTCSessionDescription(data.answer));
    } else if (data.type === 'candidate') {
        await peerConnection.addIceCandidate(new RTCIceCandidate(data.candidate));
    }
};

// 4. Send Text Messages
sendBtn.addEventListener('click', () => {
    const text = messageInput.value;
    if (text.trim() === '') return;
    
    socket.send(JSON.stringify({ type: 'message', text }));
    appendMessage(text, true);
    messageInput.value = '';
});

// 5. Exchange Documents (File Upload Simulation via Base64 or URL)
attachBtn.addEventListener('click', () => fileInput.click());

fileInput.addEventListener('change', () => {
    const file = fileInput.files[0];
    if (!file) return;

    // In a real app, you would upload the file to a cloud storage (e.g., AWS S3)
    // and send the URL. Here we simulate by sending the file name.
    const fileData = {
        type: 'file',
        name: file.name,
        url: URL.createObjectURL(file) // Temporary local URL for demonstration
    };
    
    socket.send(JSON.stringify(fileData));
    appendMessage(`📄 Document sent: ${file.name}`, true, true);
});

// Helper to append messages to UI
function appendMessage(text, isSent, isFile = false) {
    const div = document.createElement('div');
    div.classList.add('message');
    if (isFile) div.classList.add('file-message');
    if (isSent) div.style.marginLeft = 'auto';
    div.innerHTML = text;
    messageContainer.appendChild(div);
    messageContainer.scrollTop = messageContainer.scrollHeight;
}

// Start the app
initMedia();
