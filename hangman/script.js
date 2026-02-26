const themes = [
    { name:"City", words:["FLORENCE","LISBON","BANGKOK","LIVERPOOL"] },
    { name:"Fruit", words:["APPLE","MANGO","PINEAPPLE","BANANA"] },
    { name:"French Food", words:["CROISSANT","BAGUETTE","FROMAGE"] }
];

let selectedWord="";
let hidden=[];
let wrong=0;

const wordDiv=document.getElementById("word");
const resultDiv=document.getElementById("result");
const themeDiv=document.getElementById("themeDisplay");
const keyboard=document.getElementById("keyboard");
const newGameBtn=document.getElementById("newGame");
const parts=document.querySelectorAll(".part");

document.querySelectorAll(".theme-buttons button").forEach(btn=>{
    btn.addEventListener("click", startGame);
});

newGameBtn.addEventListener("click", resetGame);

function startGame(){
    const themeIndex=this.dataset.theme;
    const theme=themes[themeIndex];
    themeDiv.innerText="Theme: "+theme.name;

    selectedWord=theme.words[Math.floor(Math.random()*theme.words.length)];
    hidden=Array(selectedWord.length).fill("_");

    wrong=0;
    updateWord();
    createKeyboard();
    resultDiv.innerText="";
    newGameBtn.style.display="none";
    hideAllParts();
}

function updateWord(){
    wordDiv.innerText=hidden.join(" ");
}

function createKeyboard(){
    keyboard.innerHTML="";
    for(let i=65;i<=90;i++){
        const btn=document.createElement("button");
        btn.innerText=String.fromCharCode(i);
        btn.addEventListener("click",handleGuess);
        keyboard.appendChild(btn);
    }
}

function handleGuess(){
    const letter=this.innerText;
    this.disabled=true;

    if(selectedWord.includes(letter)){
        for(let i=0;i<selectedWord.length;i++){
            if(selectedWord[i]===letter){
                hidden[i]=letter;
            }
        }
    }else{
        wrong++;
        drawHangman();
    }

    updateWord();
    checkGame();
}

function drawHangman(){
    if(wrong<=parts.length){
        parts[wrong-1].style.visibility="visible";
    }
}

function hideAllParts(){
    parts.forEach(p=>p.style.visibility="hidden");
}

function checkGame(){
    if(!hidden.includes("_")){
        resultDiv.innerHTML="<span style='color:greenyellow;'>You win!</span>";
        endGame();
    }

    if(wrong===6){
        resultDiv.innerHTML="<span style='color:orange;'>Game Over!</span>";
        wordDiv.innerText=selectedWord;
        endGame();
    }
}

function endGame(){
    newGameBtn.style.display="block";
    document.querySelectorAll("#keyboard button").forEach(btn=>{
        btn.disabled=true;
    });
}

function resetGame(){
    themeDiv.innerText="";
    wordDiv.innerText="";
    keyboard.innerHTML="";
    resultDiv.innerText="";
    newGameBtn.style.display="none";
    hideAllParts();
}