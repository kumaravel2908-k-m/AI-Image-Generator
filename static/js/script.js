const promptInput = document.getElementById("prompt");
const generateButton = document.getElementById("generate-btn");

const loading = document.getElementById("loading");
const errorMessage = document.getElementById("error-message");

const imageContainer = document.getElementById("image-container");
const generatedImage = document.getElementById("generated-image");
const downloadButton = document.getElementById("download-btn");
const historySection = document.getElementById("history-section");
const historyContainer = document.getElementById("history-container");
function loadHistory() {

    const history = JSON.parse(
        localStorage.getItem("imageHistory") || "[]"
    );

    if (history.length === 0) {
        return;
    }

    historySection.classList.remove("hidden");

    history.forEach(function (imageUrl) {
        addImageToHistory(imageUrl);
    });
}


function addImageToHistory(imageUrl) {

    const historyItem = document.createElement("div");
    historyItem.className = "history-item";

    const historyImage = document.createElement("img");
    historyImage.src = imageUrl;
    historyImage.alt = "Generated image";

    historyItem.appendChild(historyImage);
    historyContainer.prepend(historyItem);
}

generateButton.addEventListener("click", async function () {

    const prompt = promptInput.value.trim();

    if (prompt === "") {
        errorMessage.textContent = "Please enter a prompt first.";
        errorMessage.classList.remove("hidden");
        return;
    }

    errorMessage.classList.add("hidden");
    imageContainer.classList.add("hidden");

    loading.classList.remove("hidden");
    generateButton.disabled = true;

    try {

        const response = await fetch("/generate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                prompt: prompt
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Image generation failed.");
        }

        generatedImage.src = data.image_url;
        downloadButton.href = data.image_url;

        imageContainer.classList.remove("hidden");

        // Add generated image to history
        addImageToHistory(data.image_url);

        const history = JSON.parse(
            localStorage.getItem("imageHistory") || "[]"
        );

        history.unshift(data.image_url);

        localStorage.setItem(
            "imageHistory",
            JSON.stringify(history)
        );

        historySection.classList.remove("hidden");

    } catch (error) {

        errorMessage.textContent = error.message;
        errorMessage.classList.remove("hidden");

    } finally {

        loading.classList.add("hidden");
        generateButton.disabled = false;

    }
});
loadHistory();