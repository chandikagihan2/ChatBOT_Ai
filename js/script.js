const dataArray = [];

function clicked() {

    const myHeaders = new Headers();
    myHeaders.append("Authorization", "Bearer ");
    myHeaders.append("Content-Type", "application/json");
    myHeaders.append("Cookie", "__cf_bm=K0Q6ESO8M4KQKmTZo_kMgQS71sy7mBWcAFJZNsq24.s-1796048351.7194796-1.0.1.1-I3BhJydBJEi7ZO1G3BunLuzuoEqvU4XZv8etijomM4g.gv1kor9gofqMitSbUtDXf5Rolk5l_41wljm3FYfTfVc7FOgl5MCcJsJzJm.UxArYpl0uFwTwaR1eRyIj4vsH");

    let question = document.getElementById("inputText").value;

    const raw = JSON.stringify({
        "model": "openai/gpt-oss-20b",
        "input": question
    });

    const requestOptions = {
        method: "POST",
        headers: myHeaders,
        body: raw,
        redirect: "follow"
    };

    let answer;
    
    document.getElementById("chatArea").innerHTML="";
    fetch("https://api.groq.com/openai/v1/responses", requestOptions)
        .then((response) => response.json())
        .then((result) => {
            answer = result.output[1].content[0].text;
            
            let details = {
                question: question,
                answer: answer
            }
            dataArray.push(details);

            for (let i = 0; i < dataArray.length; i++) {
                document.getElementById("chatArea").innerHTML += `
                <div class="message userMessage">
                    ${dataArray[i].question}
                </div>

                <div class="message aiMessage">
                ${dataArray[i].answer}
                </div>
                `;
            }
        })

}

const chatArea = document.getElementById("chatArea");

const observer = new MutationObserver(() => {

    const aiMessages = document.querySelectorAll(".aiMessage:not([data-formatted])");

    aiMessages.forEach((message) => {

        const markdownText = message.textContent;

        message.innerHTML = DOMPurify.sanitize(
            marked.parse(markdownText)
        );

        message.dataset.formatted = "true";

    });

        document.getElementById("inputText").value="";



});

observer.observe(chatArea, {
    childList: true,
    subtree: true
});

document.getElementById("inputText").addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        clicked();
    }

});