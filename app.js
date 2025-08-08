/*
coin toss app

Requirments to use:
//const coinArray = ['Heads', 'Tails'];
document.querySelector()
//document.querySelectorAll()
//for(let i =0; i< buttons.length;i++)
//buttons[i].addEventListener()
//e.target.innerText
//Math.floor(Math.random() * coinArray.length)
//if (playerGuess === computerGuess)
*/

let computerGuessText = document.getElementById('computer-guess');
let winText = document.getElementById('winner-text');
let scoreText = document.getElementById('score-text');
const buttons = document.querySelectorAll('button');

//const coinArray = ['Heads', 'Tails'];
let playerGuess;
let computerGuess;
let pScore = 0;
let cScore = 0;

winText.textContent = `__________`;
computerGuessText.textContent = `__________`;
scoreText.textContent = `__________`;

//console.log(buttons[0].id, buttons[1].id);

for(let i = 0; i < buttons.length;i++){
    buttons[i].addEventListener('click', function(e){ // next time build a function and call it here
        const randomNum = Math.floor(Math.random() * buttons.length)
        //console.log(randomNum);

        if (e.target.textContent === 'Heads'){
            playerGuess = 'Heads';
            winText.textContent = `You picked Heads.`;
        } else {
            playerGuess = 'Tails';
            winText.textContent = `You picked Tails.`;
        };

        if( randomNum < 1 ){
            computerGuess = 'Heads';
            computerGuessText.textContent = computerGuess;            
        } else {
            computerGuess = 'Tails';
            computerGuessText.textContent = computerGuess;           
        };

        if (playerGuess === 'Heads' && computerGuess === 'Tails'){
            winText.textContent = `Player Wins!`;
            scoreText.textContent = `Player: ${pScore += 1}, Computer: ${cScore}.`;
        } else if ( playerGuess === computerGuess ) {
            winText.textContent = `You Tie!`;
            scoreText.textContent = `Player: ${pScore}, Computer: ${cScore}.`;
        } else {
            winText.textContent = `You Lose!`;
            scoreText.textContent = `Player: ${pScore}, Computer: ${cScore += 1}.`;
        };
       
    });
    
};

// could do score like this
// const score = [ 0, 0 ];
// score[0]++ <- player
// score[1]++ <- computer
/* Instructor Code:
        const coinArray = ["Heads", "Tails"];
        let score = [0, 0];
        const message = document.querySelector(".message");
        const buttons = document.querySelectorAll("button");
 
        for (let i = 0; i < buttons.length; i++) {
            buttons[i].addEventListener("click", tossCoin);
        }
 
        function tossCoin(e) {
            let playerGuess = e.target.innerText;
            let computerToss = Math.floor(Math.random() * coinArray.length);
            let computerGuess = coinArray[computerToss];
            message.innerHTML = "Computer Selected " + computerGuess + "<br>";
            let output;
            if (playerGuess === computerGuess) {
                output = "Player Wins";
                score[0]++;
            }
            else {
                output = "Computer Wins";
                score[1]++;
            }
            message.innerHTML += output + "<br>Player " + score[0] + " Computer " + score[1];
        }
*/