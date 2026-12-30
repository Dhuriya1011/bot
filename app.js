const form = document.querySelector("#chat-form");
const input = document.querySelector("#message");
const messages = document.querySelector("#messages");
const sendButton = document.querySelector("#send-button");
const errorBox = document.querySelector("#error");

function addMessage(text, type) {
  const message = document.createElement("div");
  message.className = `message ${type}`;
  message.textContent = text;
  messages.appendChild(message);
  messages.scrollTop = messages.scrollHeight;
  return message;
}

function setError(message) {
  errorBox.textContent = message;
  errorBox.hidden = !message;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const message = input.value.trim();
  if (!message) return;

  setError("");
  addMessage(message, "user");
  input.value = "";

  const loadingMessage = addMessage("Thinking...", "bot loading");
  input.disabled = true;
  sendButton.disabled = true;

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Something went wrong.");
    }

    loadingMessage.textContent = data.reply;
    loadingMessage.className = "message bot";
  } catch (error) {
    loadingMessage.remove();
    setError(error.message || "Could not send your message. Please try again.");
  } finally {
    input.disabled = false;
    sendButton.disabled = false;
    input.focus();
  }
});
