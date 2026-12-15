var i = 0;
var txt = "Click the button to see a random person that does not exist."; 
var speed = 250;

function typeWriter() {
  if (i < txt.length) {
    document.getElementById("typeWriter").innerHTML += txt.charAt(i);
    i++;
    setTimeout(typeWriter, speed);
  }
}

typeWriter();



const newPerson = document.querySelector(".newFace");
const newAdvice = document.querySelector(".newAdvice");
const newFace = document.querySelector(".newFace");
const typeText = document.querySelector(".typeText");

var j = 0;
var text = "Click on the person that does not exist to hear their life altering wisdom."; 
var speedj = 150;

function typeWriterAgain() {
  if (j < text.length) {
    document.getElementById("typeWriterAgain").innerHTML += text.charAt(j);
    j++;
    setTimeout(typeWriterAgain, speedj);
  }
}

newPerson.addEventListener("click", function() {
    newAdvice.style.backgroundImage = "url(https://narkis.ai/api/avatar?)";
    newAdvice.style.visibility = "visible";
    newFace.style.display = "none";
    typeText.style.display = "none";

    typeWriterAgain();

})



const newQuote = document.querySelector(".newAdvice");
let currentAdvice = "";

const factUrl = "https://uselessfacts.jsph.pl/api/v2/facts/random";
const adviceUrl = "	https://api.adviceslip.com/advice";

function setAdviceElement() {
    const adviceElem = document.querySelector(".currentAdvice");
    const quoteBubble = document.querySelector(".quoteBubble");
    adviceElem.textContent = '"' + currentFact + ' And then I understood. ' + currentAdvice + '"';
    quoteBubble.style.display = "flex";
}

async function getQuote() {
    const response = await fetch(adviceUrl);

    const data = await response.json();
    currentAdvice = data.slip.advice;

    const factResponse = await fetch(factUrl);
    const fact = await factResponse.json();
    currentFact = fact.text;

    setAdviceElement();

    
}

const writerText = document.querySelector(".writerText");

newQuote.addEventListener("click", function(){
    newAdvice.style.display = "none";
    writerText.style.display = "none";
    getQuote();
});

