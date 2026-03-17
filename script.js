let computer_choice = '';
let display_user_choice = document.querySelector('.display_user_choice');
let display_choice = document.querySelector('.display_choice');
let display_winner = document.querySelector('.display-winner');
let score = JSON.parse(localStorage.getItem('score')) || {
    wins: 0, 
    loses: 0,
    ties: 0
};

function ComputerPick(){
    let a = Math.trunc(Math.random()*3);
    let computer_choice = '';
    if (a == 0){
        computer_choice = 'Rock';
    }else if(a == 1){
        computer_choice = 'Paper';
    }else{
        computer_choice = 'Scissors';
    }
    return computer_choice;
}

let isAutoplay = false;
let intervalId;
function autoplay(){
    if(!isAutoplay){
        intervalId = setInterval(function(){
        let user_choice = ComputerPick();
        Final(user_choice);
        }, 1000);
        isAutoplay = true;
    }
    else{
        clearInterval(intervalId);
        isAutoplay = false;
    }
}

let typing = document.querySelector('body');
typing.addEventListener('keydown', function(event){
    let word = event.key;
    if (word === 'r' || word === 'R'){
        Final('Rock');
    }else if(word === 'p' || word === 'P'){
        Final('Paper');
    }else if(word === 's' || word === 'S'){
        Final('Scissors')
    }
})

function Final(user_choice){
    let result = '';
    let bot_choice = ComputerPick();
    console.log(`User choice is : ${user_choice}`);
    console.log(`Computer choice is: ${bot_choice}`);
    if(user_choice == bot_choice){
        result = 'Match Tied';
    }else if((user_choice == 'Rock' && bot_choice == 'Paper') ||
        (user_choice == 'Paper' && bot_choice == 'Scissors') || 
        (user_choice == 'Scissors' && bot_choice == 'Rock')) {
        result = 'Computer Won';
    }else{
        result = 'You Won';
    }

    if (result == 'You Won'){
        score.wins += 1;
    }else if (result == 'Computer Won'){
        score.loses += 1;
    }else if (result == 'Match Tied'){
        score.ties += 1;
    }
    localStorage.setItem('score', JSON.stringify(score));

    // display_user_choice.innerText = `${user_choice}`;
    
    if(result === 'You Won'){
        display_winner.innerText = `${result}`;
        display_winner.style.color = '#00C853';
        display_winner.style.fontSize = '26px';
    }else if(result === 'Computer Won'){
        display_winner.innerText = `${result}`;
        display_winner.style.color = '#FF3D00';
        display_winner.style.fontSize = '26px';
    }else if(result === 'Match Tied'){
        display_winner.innerText = `${result}`;
        display_winner.style.color = '#FFC107';
        display_winner.style.fontSize = '26px';
    }
    display_choice.innerHTML = `You 
            <img src="images/${user_choice}-image.png" class="display-choice-image">
            <img src="images/${bot_choice}-image.png" class="display-choice-image">
            Computer`;
    Score_reset();

//         alert(`User choice is ${user_choice}, Computer choice is: ${bot_choice}: ${result}
// Wins: ${score.wins}  Loses: ${score.loses}  Draws: ${score.ties}`);
}
Score_reset();
function Score_reset(){
    let game_count = document.querySelector('.game_count');
    game_count.innerText = `Wins: ${score.wins}, Loses: ${score.loses}, Ties: ${score.ties}`;
}
    

function ResetScore(){
    if (score.wins > 0 || score.loses > 0 || score.ties > 0){
        score.wins = 0;
        score.loses = 0;
        score.ties = 0; 
        localStorage.removeItem('score');
        Score_reset();
        alert(`Scores has been reset to zero
Wins: ${score.wins}  Loses: ${score.loses}  Draws: ${score.ties}`)
    }else{
        alert(`Play atleast one game to reset score`)
    }
}