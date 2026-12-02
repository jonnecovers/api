const newButton = document.querySelector(".newButton");
let currentAdvice = "";



const adviceUrl = "	https://api.adviceslip.com/advice";

function setAdviceElement() {
    const adviceElem = document.querySelector(".currentAdvice");
    adviceElem.textContent = currentAdvice;
}

async function getAdvice() {
    const response = await fetch(adviceUrl);

    const data = await response.json();
    currentAdvice = data.slip.advice;

    setAdviceElement();

    console.log(currentAdvice);
    
}


newButton.addEventListener("click", getAdvice);







