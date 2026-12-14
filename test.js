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




const contestButton = document.querySelector(".contestButton");
let currentContest = "";

const contestUrl = "https://tourneyradar-api.vercel.app/v1/tournaments";

function setContestElement () {
    const contestElem = document.querySelector(".currentContest");
    contestElem.textContent = currentContest;
}

async function getContest() {
    const response = await fetch(contestUrl);

    const contest = await response.json();
    currentContest = contest.data[30].city;

    setContestElement();

    console.log(currentContest);
}

contestButton.addEventListener("click", getContest);




const oracleUrl = "https://yesnooracle.app/api/oracle";

async function getAnswer() {
    const response = await fetch(oracleUrl);

    const answer = await response.json();
    currentAnswer = answer.answer;
    console.log(currentAnswer);
}


    getAnswer();



const factUrl = "https://uselessfacts.jsph.pl/api/v2/facts/random";

async function getFact() {
    const response = await fetch(factUrl);

    const fact = await response.json();
    currentFact = fact.text;
    console.log(currentFact);
}


    getFact();



