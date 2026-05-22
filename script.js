const webcam = document.getElementById('webcam');
const btnStart = document.getElementById('btnStart');
const btnStop = document.getElementById('btnStop');
const btnVideo = document.getElementById('btnVideo');
const videoBox = document.getElementById('videoBox');
const videoPlayer = document.getElementById('videoPlayer');

let stream = null;

async function startCamera() {
  try {
    stream = await navigator.mediaDevices.getUserMedia({ video: true });
    webcam.srcObject = stream;
  } catch (err) {
    alert('No se pudo acceder a la cámara');
    console.error(err);
  }
}

function stopCamera() {
  if (stream) {
    stream.getTracks().forEach(track => track.stop());
    webcam.srcObject = null;
  }
}

function toggleVideo() {
  videoBox.classList.toggle('hidden');

  if (!videoBox.classList.contains('hidden')) {
    videoPlayer.play();
  } else {
    videoPlayer.pause();
    videoPlayer.currentTime = 0;
  }
}

btnStart.addEventListener('click', startCamera);
btnStop.addEventListener('click', stopCamera);
btnVideo.addEventListener('click', toggleVideo);