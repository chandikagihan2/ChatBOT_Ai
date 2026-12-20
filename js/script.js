
const chatHistory = [];

async function clicked() {

    const inputText = document.getElementById("inputText");
    const chatArea = document.getElementById("chatArea");
    const sendButton = document.querySelector(".inputArea button");

    const question = inputText.value.trim();

    if (question === "") {
        return;
    }

    inputText.value = "";

    const userMessage = document.createElement("div");
    userMessage.className = "message userMessage";
    userMessage.textContent = question;

    chatArea.appendChild(userMessage);

    chatHistory.push({
        role: "user",
        content: question
    });

    const aiMessage = document.createElement("div");
    aiMessage.className = "message aiMessage";
    aiMessage.textContent = "Thinking...";

    chatArea.appendChild(aiMessage);

    chatArea.scrollTop = chatArea.scrollHeight;

    sendButton.disabled = true;

    try {

        const response = await fetch("/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                messages: chatHistory
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Something went wrong");
        }

        const answer = result.answer;

        chatHistory.push({
            role: "assistant",
            content: answer
        });

        aiMessage.innerHTML = DOMPurify.sanitize(
            marked.parse(answer)
        );

    } catch (error) {

        aiMessage.textContent = "Error: " + error.message;

        console.error(error);

        chatHistory.pop();

    } finally {

        sendButton.disabled = false;

        chatArea.scrollTop = chatArea.scrollHeight;

        inputText.focus();

    }

}

window.clicked = clicked;

document.getElementById("inputText").addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        event.preventDefault();
        clicked();
    }

});
