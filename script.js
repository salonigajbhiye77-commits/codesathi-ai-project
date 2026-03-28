const API_KEY = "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";


async function sendMessage() {
  const input = document.getElementById("user-input");
  const message = input.value.trim();

  if (!message) return;

  // Show user message
  addMessage(message, "user");
  input.value = "";

  // Convert to lowercase
  const lowerMessage = message.toLowerCase();



  // Matches any variation of "who made/created you" or "your creator"
  if (/who (made|created|create) you|your creator/.test(lowerMessage)) {
    addMessage("Saloni created me! 👩‍💻", "bot");
    return; // STOP here, no API call
  }

  // Matches "who are you"
  if (/who are you/.test(lowerMessage)) {
    addMessage("I am your AI Study Buddy!", "bot");
    return; // STOP here
  }

  // Matches "tell me about Saloni" or "Saloni information"
  if (/tell me about saloni|(saloni information|who is saloni)/.test(lowerMessage)) {
    addMessage(
      "Saloni is a passionate BTech IT student, learning frontend, AI, and DSA. She participates in hackathons and loves creating projects! 💻✨",
      "bot"
    );
    return; // STOP here
  }

  
  addMessage("Typing...", "bot");

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + API_KEY,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "openai/gpt-3.5-turbo",
        messages: [{ role: "user", content: message }]
      })
    });

    const data = await response.json();

    // Remove "Typing..."
    const typingMsg = document.querySelector(".bot:last-child");
    if (typingMsg) typingMsg.remove();

    addMessage(data.choices[0].message.content, "bot");

  } catch (error) {
    const typingMsg = document.querySelector(".bot:last-child");
    if (typingMsg) typingMsg.remove();

    addMessage("Oops! Something went wrong.", "bot");
    console.error(error);
  }
}

// Add message to chat box
function addMessage(text, sender) {
  const chatBox = document.getElementById("chat-box");
  const msg = document.createElement("div");

  msg.className = sender;
  msg.innerText = text;

  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight; // auto-scroll
}