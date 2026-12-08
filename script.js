
// FRONTEND AND BACKEND CONNECTION

async function checkBackendStatus() {
    const statusBox = document.getElementById("backendStatus");

    if (!statusBox) return;

    try {
        const response = await fetch("http://localhost:5000/status");

        if (!response.ok) {
            throw new Error("Backend not available");
        }

        const data = await response.json();

        statusBox.innerText = "🟢 Backend: Connected | Running";

    } catch (error) {
        statusBox.innerText = "🔴 Backend: Disconnected";
    }
}


// AI CONCEPT EXPLANATION

async function explainConcept() {

    const topic = document.getElementById("topic").value.trim();
const language = document.getElementById("language").value;

    const result = document.getElementById("result");
    const button = document.getElementById("explainBtn");

    if (!topic) {
        result.innerText = "Please enter a topic first!";
        return;
    }

    button.disabled = true;
    button.innerText = "AI is thinking...";
    result.innerText = "Generating your explanation...";

    try {

        const response = await fetch("http://localhost:5000/explain", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                topic: topic,
                language : language
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "AI request failed");
        }

        result.innerText = data.answer;

    } catch (error) {

        result.innerText = "Error: " + error.message;

    } finally {

        button.disabled = false;
        button.innerText = "Explain Concept ✨";

    }
}


// CHECK BACKEND WHEN WEBSITE OPENS
// AI QUIZ GENERATOR

async function generateQuiz() {

    const topic = document.getElementById("topic").value.trim();
    const language = document.getElementById("language").value;

    const quizResult = document.getElementById("quizResult");
    const quizButton = document.getElementById("quizBtn");

    if (!topic) {
        quizResult.innerText = "Please enter a topic first!";
        return;
    }

    quizButton.disabled = true;
    quizButton.innerText = "Generating Quiz...";

    quizResult.innerText = "AI is preparing your questions...";

    try {

        const response = await fetch("http://localhost:5000/quiz", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                topic: topic,
                language: language
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Quiz generation failed");
        }

        quizResult.innerText = data.quiz;

    } catch (error) {

        quizResult.innerText = "Error: " + error.message;

    } finally {

        quizButton.disabled = false;
        quizButton.innerText = "Generate Quiz 📝";

    }
}

// EXPLAIN IT 3 WAYS

async function explainThreeWays(mode) {

    const topic = document.getElementById("topic").value.trim();
    const language = document.getElementById("language").value;

    const result = document.getElementById("threeWaysResult");

    if (!topic) {
        result.innerText = "Please enter a topic first!";
        return;
    }

    result.innerText = "AI is preparing your explanation...";

    try {

        const response = await fetch(
            "http://localhost:5000/explain-three-ways",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    topic: topic,
                    language: language,
                    mode: mode
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Request failed");
        }

        result.innerText = data.answer;

    } catch (error) {

        result.innerText = "Error: " + error.message;

    }
}

// IMAGE TO EXPLANATION
async function explainImage() {
    const imageInput = document.getElementById("imageInput");
    const language = document.getElementById("imageLanguage").value;
    const resultBox = document.getElementById("imageResult");

    const image = imageInput.files[0];

    if (!image) {
        resultBox.innerText = "Please select an image first!";
        return;
    }

    if (!["image/jpeg", "image/png", "image/webp"].includes(image.type)) {
        resultBox.innerText = "Please select a JPG, PNG or WEBP image.";
        return;
    }

    if (image.size > 5 * 1024 * 1024) {
        resultBox.innerText = "Image size must be less than 5 MB.";
        return;
    }

    resultBox.innerText = "AI is analyzing your image...";

    const formData = new FormData();
    formData.append("image", image);
    formData.append("language", language);

    try {
        const response = await fetch(
            "http://localhost:5000/explain-image",
            {
                method: "POST",
                body: formData
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Image explanation failed");
        }

        resultBox.innerText = data.answer;

    } catch (error) {
        resultBox.innerText = "Error: " + error.message;
    }
}


        r

checkBackendStatus();
