const textInput = document.getElementById('text');
const speakButton = document.getElementById('speak');
const listenButton = document.getElementById('listen');



const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();

let isSpeaking = false;
let isListening = false;


recognition.onresult = (event) => {
  const transcript = event.results[0][0].transcript;
  textInput.value += transcript;
};

recognition.onerror = (event) => {
  alert.error('Speech recognition error:', event.error);
};

speakButton.addEventListener('click', () => {
    if (!isSpeaking) {
        const text = textInput.value;
        const utterance = new SpeechSynthesisUtterance(text);
        window.speechSynthesis.speak(utterance);
        isSpeaking = true;
      } else {
        window.speechSynthesis.cancel();
        isSpeaking = false;
      }
    });
listenButton.addEventListener('click', () => {

    if (listenButton.textContent=="Stop Listening") 
        {   recognition.stop();
        listenButton.textContent="Listen"   
      } else {
       listenButton.textContent="Stop Listening"
        if(recognition==null) recognition = new SpeechRecognition();
        setTimeout(function(){ recognition.start(); }, 400);
      }
      
});