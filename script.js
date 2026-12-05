const input = document.getElementById("ai-input");
const chatBox = document.getElementById("ai-response");

function addMessage(sender, message) {
    const div = document.createElement("div");
    div.className = "message";

    const strong = document.createElement("strong");
    strong.textContent = sender + ": ";

    div.appendChild(strong);
    div.appendChild(document.createTextNode(message));

    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function speak(message) {
    const speech = new SpeechSynthesisUtterance(message);
    speech.lang = "en-US";
    speech.rate = 1;
    speech.pitch = 1;

    speechSynthesis.cancel();
    speechSynthesis.speak(speech);
}

function getResponse(message) {
    const text = message.toLowerCase();

    if (text.includes("hello") || text.includes("hi")) {
        return "Hello! Welcome back! 😊";
    }

    if (text.includes("your name")) {
        return "I am NOVA, your personal AI assistant!";
    }

    if (text.includes("time")) {
        return "The current time is " + new Date().toLocaleTimeString();
    }

    if (text.includes("date")) {
        return "Today's date is " + new Date().toDateString();
    }

    if (text.includes("how are you")) {
        return "I'm doing amazing! Ready to assist you!";
    }

    if (text.includes("robot")) {
        return "Robots are programmable machines that can perform tasks automatically or with human guidance!";
    }

    if (text.includes("help")) {
        return "You can ask me about the time, date, robots, or simply say hello!";
    }

    if (text.includes("thank")) {
        return "You're welcome! Always happy to help!";
    }

    if (text.includes("bye")) {
        return "Goodbye! See you again soon!";
    }

    return "Interesting question! My built-in brain does not know that yet. I'm still learning!";
}

function askAI() {
    const message = input.value.trim();

    if (!message) return;

    addMessage("YOU", message);

    const response = getResponse(message);

    addMessage("NOVA", response);

    speak(response);

    input.value = "";
}

input.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        askAI();
    }
});

// VOICE RECOGNITION

const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

let recognition;
let isListening = false;

if (SpeechRecognition) {
    recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onresult = function(event) {
        input.value = event.results[0][0].transcript;
        askAI();
    };

    recognition.onend = function() {
        isListening = false;
        document.getElementById("mic-button").textContent = "🎤 SPEAK";
    };

    recognition.onerror = function() {
        isListening = false;
        document.getElementById("mic-button").textContent = "🎤 SPEAK";
        alert("Could not recognize your voice. Please try again.");
    };
}

function startListening() {
    if (!recognition) {
        alert("Voice recognition is not supported in this browser.");
        return;
    }

    if (isListening) return;

    isListening = true;
    document.getElementById("mic-button").textContent = "🔴 LISTENING...";

    recognition.start();
}