function speakText(id) {
  const text = document.getElementById(id).value;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  speechSynthesis.speak(utterance);
}

function openCamera() {
  alert("Camera input feature coming soon! You can integrate OCR using Tesseract.js or Google Cloud Vision.");
}

async function translateText() {
  const input = document.getElementById('textInput').value.trim();
  if (!input) {
    alert("Please enter some text to translate.");
    return;
  }

  try {
    const response = await fetch("https://translate.argosopentech.com/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        q: input,
        source: "auto",
        target: "en",
        format: "text"
      })
    });

    const data = await response.json();
    if (data.translatedText) {
      document.getElementById('outputText').value = data.translatedText;
    } else {
      throw new Error("No translation returned");
    }
  } catch (error) {
    console.error("Translation error:", error);
    alert("Translation failed. Try again or check your internet connection.");
  }
}