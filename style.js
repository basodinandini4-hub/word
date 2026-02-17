const words = [
    { word: "butterfly", hint: "Beautiful flying insect" },
    { word: "rainbow", hint: "Colors in the sky" },
    { word: "sunflower", hint: "Tall yellow flower" },
    { word: "happiness", hint: "Feeling of joy" },
    { word: "adventure", hint: "Exciting journey" },
    { word: "serenity", hint: "State of peace" },
    { word: "chocolate", hint: "Sweet treat" },
    { word: "mountain", hint: "Very tall hill" },
    { word: "whisper", hint: "Speak very softly" },
    { word: "treasure", hint: "Valuable hidden items" },
    { word: "festival", hint: "Celebration event" },
    { word: "harmony", hint: "Pleasant combination" }
];

let score = 0;
let correctWord = "";

function initGame() {
    const randomObj = words[Math.floor(Math.random() * words.length)];
    let wordArray = randomObj.word.split("");
    
    for (let i = wordArray.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [wordArray[i], wordArray[j]] = [wordArray[j], wordArray[i]];
    }
    
    document.getElementById("scrambledWord").innerText = wordArray.join("");
    document.getElementById("hint").innerText = randomObj.hint;
    document.getElementById("wordInput").value = "";
    document.getElementById("wordInput").focus();
    correctWord = randomObj.word.toLowerCase();
    document.getElementById("message").innerText = "";
}

function checkWord() {
    const userWord = document.getElementById("wordInput").value.toLowerCase().trim();
    const messageEl = document.getElementById("message");
    
    if (!userWord) {
        messageEl.innerText = "Please enter a word!";
        messageEl.className = "message wrong";
        return;
    }
    
    if (userWord === correctWord) {
        score += 10;
        document.getElementById("score").innerText = score;
        messageEl.innerText = "🎉 Fantastic! Correct!";
        messageEl.className = "message correct";
        setTimeout(refreshWord, 1500);
    } else {
        messageEl.innerText = `❌ Nope! It's "${correctWord}"`;
        messageEl.className = "message wrong";
    }
    
    document.getElementById("wordInput").value = "";
}

function refreshWord() {
    initGame();
}

// Enter key support
document.getElementById("wordInput").addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        checkWord();
    }
});

// Initialize game
initGame();
