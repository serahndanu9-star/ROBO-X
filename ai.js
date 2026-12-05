const ai = {
    name: "NOVA AI",

    respond(command) {
        const text = command.toLowerCase();

        if (text.includes("hello")) {
            return "Hello! 👋 I am NOVA. How can I help you?";
        }

        if (text.includes("time")) {
            return "The current time is " + new Date().toLocaleTimeString();
        }

        if (text.includes("date")) {
            return "Today's date is " + new Date().toDateString();
        }

        if (text.includes("robot")) {
            return "Robotics is amazing! 🤖 Let's build the future.";
        }

        if (text.includes("help")) {
            return "Try asking me about the time, date, robots or say hello!";
        }

        return "Interesting! Tell me more. I'm learning to understand your commands.";
    }
};

function askAI() {
    const input = document.getElementById("ai-input");
    const output = document.getElementById("ai-response");

    const command = input.value.trim();

    if (!command) {
        output.textContent = "Please enter a command!";
        return;
    }

    output.textContent = ai.respond(command);
    input.value = "";
} 