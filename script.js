var i = 0;
var txt = "Click to see a person that doesn't exist."; 
var speed = 250;

function typeWriter() {
  if (i < txt.length) {
    document.getElementById("typeWriter").innerHTML += txt.charAt(i);
    i++;
    setTimeout(typeWriter, speed);
  }
}

typeWriter();



const newFace = document.querySelector(".newFace");

newFace.addEventListener("click", function() {
    newFace.style.backgroundImage = "url(https://narkis.ai/api/avatar?)";
    newFace.textContent = "";

})



const newQuote = document.querySelector(".newFace");
let currentAdvice = "";

const factUrl = "https://uselessfacts.jsph.pl/api/v2/facts/random";
const adviceUrl = "	https://api.adviceslip.com/advice";

function setAdviceElement() {
    const adviceElem = document.querySelector(".currentAdvice");
    adviceElem.textContent = '"' + currentFact + ' Hence: ' + currentAdvice + '"';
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

newQuote.addEventListener("click", getQuote);
