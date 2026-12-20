// ===== Say Hello Button Toggle =====
const contactBtn = document.getElementById("contact-btn");
const helloMessage = document.getElementById("hello-message");

if (contactBtn && helloMessage) {
  contactBtn.addEventListener("click", () => {
    helloMessage.classList.toggle("hidden");
  });
}

// ===== Floating Q&A Chat Widget =====
const chatToggleBtn = document.getElementById("chat-toggle-btn");
const chatCloseBtn = document.getElementById("chat-close-btn");
const chatWindow = document.getElementById("chat-window");
const chatMessages = document.getElementById("chat-messages");
const chatChips = document.querySelectorAll(".chat-chip");

const qaAnswers = {
  about:
    "Maddi Tulasi is an ECE graduate with teaching and admin experience, currently building practical projects to grow in web development and AI automation.",
  skills:
    "Core strengths include communication, organization, and teaching, alongside beginner web development (HTML, CSS, JavaScript, GitHub, and Vercel).",
  experience:
    "She has hands-on experience in teaching and administrative coordination, which helps her explain technical ideas clearly and keep workflows organized.",
  contact:
    "You can reach her directly using the Email Me, LinkedIn, or Say Hello buttons right on this page!"
};

function addMessage(text, senderClass) {
  const msg = document.createElement("div");
  msg.className = senderClass;
  msg.textContent = text;
  chatMessages.appendChild(msg);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

if (chatToggleBtn && chatWindow) {
  chatToggleBtn.addEventListener("click", () => {
    chatWindow.classList.toggle("hidden");
  });
}

if (chatCloseBtn && chatWindow) {
  chatCloseBtn.addEventListener("click", () => {
    chatWindow.classList.add("hidden");
  });
}

chatChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    const topic = chip.dataset.topic;
    const question = chip.textContent;
    const answer = qaAnswers[topic];

    if (answer) {
      addMessage(question, "user-msg");
      setTimeout(() => addMessage(answer, "bot-msg"), 250);
    }
  });
});