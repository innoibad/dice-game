let player1Name = prompt('Enter first player name')
let player2Name = prompt('Enter second player name')


if(player1Name === '' || player1Name === null){
    document.querySelector('#player1NameUI').innerHTML = "Player 1"
}else{
    document.querySelector('#player1NameUI').innerHTML = player1Name
}

if(player2Name === '' || player2Name === null){
    document.querySelector('#player2NameUI').innerHTML = "Player 2"
}else{
    document.querySelector('#player2NameUI').innerHTML = player2Name
}

let player1Turn = true;

var totalNumber = document.querySelector('#totalNumber');
var player1Area = document.querySelector('#player1')
player1Area.classList.add('active')
var player2Area = document.querySelector('#player2')
var player2CurrentScore = document.querySelector('#player2CurrentScore')

let player1TotalScoreUI= document.querySelector('#player1totalNumber')
let player2TotalScoreUI= document.querySelector('#player2totalNumber')

let winner = 50 ;


var player1CurrentScore = document.querySelector('#player1CurrentScore')
var diceimage = document.querySelector('img')
let currentScore = 0;
let totalScorePlayer1 = 0;
let totalScorePlayer2 = 0;

function rollDice(){
    var numberGenrate = Math.ceil(Math.random()* 6)
    console.log(numberGenrate)
    diceimage.src =`./assest/${numberGenrate}.webp` 
    
    if(numberGenrate === 1){
        currentScore = 0;

        if(player1Turn){
            player1CurrentScore.innerHTML = currentScore
            player1Turn = false;
            
        }else{
            player2CurrentScore.innerHTML = currentScore
            player1Turn = true
        }

        player1Area.classList.toggle('active')
        player2Area.classList.toggle('active')
        
        return
    }
    
    currentScore += numberGenrate
    
    if(player1Turn){
        player1CurrentScore.innerHTML = currentScore
    }else{
       player2CurrentScore.innerHTML =currentScore
    }


    console.log(`${currentScore} ===>currentNumber `)
    
    
}

function holdDice(){
    
        if(player1Turn){
              
            totalScorePlayer1 +=  currentScore
              
            player1TotalScoreUI.innerHTML = totalScorePlayer1
            
            currentScore = 0;
            
            player1CurrentScore.innerHTML = currentScore

            if(totalScorePlayer1 >= winner ){
                if(player1Name === '' ||player1Name === null){
                    
                    alert(`player 1 is the winner`)
            }else{
                alert(`${player1Name} is the winner`)
            }
                 totalScorePlayer1 = 0; 
                 totalScorePlayer2 = 0;
                 player1TotalScoreUI.innerHTML = 0
                 player2TotalScoreUI.innerHTML = 0

                return
            }
       
            player1Turn = false;
            
        }else{
              
            totalScorePlayer2 +=  currentScore
              
            player2TotalScoreUI.innerHTML = totalScorePlayer2
              
            currentScore = 0;

       
            player2CurrentScore.innerHTML = currentScore

             if(totalScorePlayer2 >= winner ){
                
            if(player2Name === '' ||player2Name === null){
                    
                    alert(`player 2 is the winner`)
            }else{
                alert(`${player2Name} is the winner`)
            }
                 
                player1TotalScoreUI.innerHTML = 0
                  totalScorePlayer1 = 0; 
                  totalScorePlayer2 = 0;
                 player2TotalScoreUI.innerHTML = 0
                return
            }
            player1Turn = true
        }

        player1Area.classList.toggle('active')
        player2Area.classList.toggle('active')


    }


    function NewGame(){
     player1Name = prompt('what is your name')
     player2Name = prompt('what is your name')


document.querySelector('#player1NameUI').innerHTML = player1Name
document.querySelector('#player2NameUI').innerHTML = player2Name
 player1Turn = true; 
 currentScore = 0; 
 totalScorePlayer1 = 0; 
 totalScorePlayer2 = 0;
  player1TotalScoreUI.innerHTML = totalScorePlayer1
  player2TotalScoreUI.innerHTML = totalScorePlayer2
player2CurrentScore.innerHTML =currentScore
player1CurrentScore.innerHTML =currentScore

 }


