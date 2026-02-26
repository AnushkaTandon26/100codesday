const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");

const fromLang = document.getElementById("fromLang");
const toLang = document.getElementById("toLang");

const translateBtn = document.getElementById("translateBtn");

// TRANSLATE
translateBtn.onclick = async () => {

    const text = inputText.value.trim();
    if(!text) return;

    try{

        const response = await fetch("https://libretranslate.de/translate",{
            method:"POST",
            headers:{ "Content-Type":"application/json" },
            body:JSON.stringify({
                q:text,
                source:fromLang.value,
                target:toLang.value,
                format:"text"
            })
        });

        const data = await response.json();
        outputText.value = data.translatedText;

    }catch(e){
        alert("Translation failed");
    }
};



// COPY
document.getElementById("copyBtn").onclick = () => {

    navigator.clipboard.writeText(outputText.value);
    alert("Copied!");
};



// SPEAK
document.getElementById("speakBtn").onclick = () => {

    if(!outputText.value) return;

    const speech = new SpeechSynthesisUtterance(outputText.value);

    const langMap = {
        en:"en-US",
        hi:"hi-IN",
        es:"es-ES",
        fr:"fr-FR"
    };

    speech.lang = langMap[toLang.value] || "en-US";

    speechSynthesis.cancel();
    speechSynthesis.speak(speech);
};