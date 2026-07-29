// Patriots button interaction

const patriotButton = document.getElementById("patriotButton");
const message = document.getElementById("message");


patriotButton.addEventListener("click", function(){

    message.textContent = "Let's Go Pats!";

});




// Fan voting system

const buttons = document.querySelectorAll(".vote");

const voteResult = document.getElementById("voteResult");


let votes = {

    "Tom Brady": 0,
    "Rob Gronkowski": 0,
    "Julian Edelman": 0

};



buttons.forEach(button => {


button.addEventListener("click", function(){


let player = button.dataset.player;


votes[player]++;


voteResult.textContent =
player + " currently has " + votes[player] + " vote(s)! ⭐";


});


});
