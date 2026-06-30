const div1 = document.getElementById("div1");
const input = document.getElementById("input");
const button = document.getElementById("button");
const header = document.getElementById("header");

header.textContent = "В сети";

let typingTimer;

// Отправка сообщения
function sendMessage() {

    const text = input.value.trim();

    if (text === "") return;

    const now = new Date();

    const time = now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });

    const message = document.createElement("div");

    message.className = "message";

    message.innerHTML = `
        <span class="message-text">${text}</span>
        <span class="message-time">${time}</span>
    `;

    div1.appendChild(message);

    input.value = "";

    div1.scrollTop = div1.scrollHeight;

    header.textContent = "В сети";
}

// Отправка кнопкой
button.addEventListener("click", sendMessage);

// Отправка Enter
input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        e.preventDefault();
        animateButton();
        sendMessage();
        // animateButton();
    }
});

// Статус "Печатает..."
input.addEventListener("input", function () {

    if (input.value.trim() !== "") {
        header.textContent = "Печатает...";
    } else {
        header.textContent = "В сети";
    }

    clearTimeout(typingTimer);

    typingTimer = setTimeout(function () {
        header.textContent = "В сети";
    }, 2500);

});

function animateButton() {
    button.classList.add("click");

    setTimeout(() => {
        button.classList.remove("click");
    }, 200);
}