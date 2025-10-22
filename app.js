const numberGenerator = () => Math.ceil(Math.random() * 20);
let checkNumber = numberGenerator();
console.log(checkNumber);

let check = () => {
    let input = document.getElementById("number");
    let victory = document.getElementById("victory");
    let score = document.getElementById("score");
    let highScore = document.getElementById("highScore");
    let question = document.querySelector(".question");

    if (input.value == checkNumber) {
        victory.innerHTML = `Victory!`;
        score.innerHTML = +score.innerHTML + 1;
        highScore.innerHTML = +highScore.innerHTML + 1;
        document.body.style.backgroundColor = "green";
        document.body.style.color = "white";
        question.innerHTML = "";
        setTimeout(() => {
            victory.innerHTML = `Guess Number`;
            score.innerHTML = 20;
            highScore.innerHTML = 0;
            document.body.style.backgroundColor = "#39d0b4";
            document.body.style.color = "#000";
            checkNumber = numberGenerator();
            console.log(checkNumber);
            input.value = "";
        }, 3000);
    } else if (input.value > checkNumber) {
        victory.innerHTML = `You Lost...Oops Very High`;
        score.innerHTML = +score.innerHTML - 1;
        highScore.innerHTML = +highScore.innerHTML - 1;
        document.body.style.backgroundColor = "red";
        document.body.style.color = "white";
        input.value = "";
    } else {
        victory.innerHTML = `You Lost...Oops Very Low`;
        score.innerHTML = +score.innerHTML - 1;
        highScore.innerHTML = +highScore.innerHTML - 1;
        document.body.style.backgroundColor = "red";
        document.body.style.color = "white";
        input.value = "";
    }
};

const key = () => {
    const input = document.getElementById("number");
    if (input.value.length > 2) {
        input.value = input.value.slice(0, 2);
    }
    console.log(input.value);
};

// let random = numberGenerator();
// console.log(again);
// alert("Let's start new Game is started Successfully!!");


let Again = () => {
    alert("Let's Try again");
};