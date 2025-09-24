function speak(text) {
  if ('speechSynthesis' in window) {
    let msg = new SpeechSynthesisUtterance(text);
    msg.rate = 1;
    msg.pitch = 1.12;
    msg.lang = "en-US";
    function setVoiceAndSpeak() {
      let voices = window.speechSynthesis.getVoices();
      let femaleVoice = voices.find(v =>
        v.name.toLowerCase().includes("female") ||
        v.name.toLowerCase().includes("zira") ||
        v.name.toLowerCase().includes("samantha") ||
        v.name.toLowerCase().includes("karen") ||
        v.name.toLowerCase().includes("alice") ||
        v.name.toLowerCase().includes("julie") ||
        v.name.toLowerCase().includes("emma")
      );
      if (femaleVoice) msg.voice = femaleVoice;
      window.speechSynthesis.speak(msg);
    }
    if (window.speechSynthesis.getVoices().length === 0) {
      window.speechSynthesis.addEventListener('voiceschanged', setVoiceAndSpeak, {once: true});
    } else {
      setVoiceAndSpeak();
    }
  }
}

function listen() {
  if ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window) {
    let SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    let recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.start();
    recognition.onresult = function(event) {
      let transcript = event.results[0][0].transcript.toLowerCase();

      if (transcript.includes('academics')) {
        speak("Opening Academics section.");
        window.location.href = "academics.html"; 
      } else if (transcript.includes('apply now')) {
        speak("Opening Apply Now.");
        document.querySelector('.btn.apply')?.click(); 
      } else if (transcript.includes('call now')) {
        speak("Opening Call Now.");
        document.querySelector('.btn.call')?.click();
      } else if (transcript.includes('request call back')) {
        speak("Opening Request Call Back.");
        document.querySelector('.btn.request')?.click();
      } else if (transcript.includes('about')) {
        speak("Opening About section.");
        window.location.href = "about.html";
      } else if (transcript.includes('schools')) {
        speak("Opening Schools section.");
        window.location.href = "schools.html";
      } else if (transcript.includes('placements')) {
        speak("Opening Placements section.");
        window.location.href = "index.html"; // Change to placements.html if needed
      } else if (transcript.includes('back to home section') || transcript.includes('home')) {
        speak("Opening Home section.");
        window.location.href = "index.html"; // Your home page path
      } else if (transcript.includes('hello')) {
        speak("Hello! How can I assist you today?");
      } else if (transcript.includes('your name')) {
        speak("I am your voice assistant.");
      } else if (transcript.includes('fcit')) {
        speak("Faculty of Computing IT is a leading tech institution.");
      } else {
        speak("Sorry, I did not understand.");
      }
    };
    recognition.onerror = function(event) {
      speak("There was an error with the recognition.");
    };
  } else {
    speak("Speech recognition is not supported in your browser.");
  }
}

document.getElementById('voice-assistant-btn').onclick = listen;

// Optional: check microphone permission status and handle accordingly
if (navigator.permissions) {
  navigator.permissions.query({ name: "microphone" }).then(function(result) {
    if (result.state === "granted") {
      // Optionally auto-start listen()
    }
  });
}
