let rock = document.querySelector("#rock");
let paper = document.querySelector("#paper");
let scissors = document.querySelector("#scissors");
let msg = document.querySelector("#msg");
let uScores = document.querySelector("#userscore");
let cScores = document.querySelector("#computerscore");

let userscore = 1;
let computerscore = 1;

let User = function User() {
  rock.addEventListener("click", () => {
    let userChoice = rock.id;
    console.log("User: " + userChoice);

    let compChoice = computer();
    console.log("Computer: " + compChoice);

    winner(userChoice, compChoice);
  });

  paper.addEventListener("click", () => {
    let userChoice = paper.id;
    console.log("User: " + userChoice);

    let compChoice = computer();
    console.log("Computer: " + compChoice);

    winner(userChoice, compChoice);
  });

  scissors.addEventListener("click", () => {
    let userChoice = scissors.id;
    console.log("User: " + userChoice);

    let compChoice = computer();
    console.log("Computer: " + compChoice);

    winner(userChoice, compChoice);
  });
};

function computer() {
  let choices = ["rock", "paper", "scissors"];
  let index = Math.floor(Math.random() * 3);
  return choices[index];
}

User();

function winner(userChoice, compChoice) {
  if (userChoice === compChoice) {
    msg.innerText = "Match is Drawn😄, Try again";
    msg.style.backgroundColor = "rgb(57, 220, 57)";
  } 
  else if (userChoice === rock.id && compChoice === paper.id) {
    msg.innerText = `You Lost☹️. ${compChoice} beats your ${userChoice}`;
    msg.style.backgroundColor = "red";
    cScores.innerText = computerscore++;
  } 
  else if (userChoice === rock.id && compChoice === scissors.id) {
    msg.innerText = `You Win🥳! Your ${userChoice} beats ${compChoice}`;
    msg.style.backgroundColor = "rgb(57, 220, 57)";
    uScores.innerText = userscore++;
  } 
  else if (userChoice === paper.id && compChoice === rock.id) {
    msg.innerText = `You Win🥳! Your ${userChoice} beats ${compChoice}`;
    msg.style.backgroundColor = "rgb(57, 220, 57)";
    uScores.innerText = userscore++;
  } 
  else if (userChoice === paper.id && compChoice === scissors.id) {
    msg.innerText = `You Lost☹️. ${compChoice} beats your ${userChoice}`;
    msg.style.backgroundColor = "red";
    cScores.innerText = computerscore++;
  } 
  else if (userChoice === scissors.id && compChoice === rock.id) {
    msg.innerText = `You Lost☹️. ${compChoice} beats your ${userChoice}`;
    msg.style.backgroundColor = "red";
    cScores.innerText = computerscore++;
  } 
  else if (userChoice === scissors.id && compChoice === paper.id) {
    msg.innerText = `You Win🥳! Your ${userChoice} beats ${compChoice}`;
    msg.style.backgroundColor = "rgb(57, 220, 57)";
    uScores.innerText = userscore++;
}
}






