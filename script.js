let boxes = document.querySelectorAll(".box");
let resetButton = document.querySelector("#reset-btn");
let turn = true;
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
const winPatterns=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
];
boxes.forEach((box)=>{
    box.addEventListener("click", ()=>{
        console.log("box was click");
        if (turn){
            box.innerText= "0";
            turn = false;
        }
        else{
            box.innerText= "X";
            turn = true;
        }
        // box not work for new click on button
        box.disabled= true;
        checkWinner();
    });
});
const resetGame = () =>{
    turn = true;
    enableBoxes();
    msgContainer.classList.add("hide");

}
const enableBoxes = () =>{
    for (let box of boxes){
        box.disabled =false;
        box.innerText= "";
    }
}
const disableBoxes = () =>{
    for (let box of boxes){
        box.disabled =true;
    }
}

const showWinner = (winner)=>{
    msg.innerText=`Congratulations winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
}
const checkWinner = () =>{
    for (pattern of winPatterns){
        // console.log(
        //      boxes[pattern[0]].innerText
        //     ,boxes[pattern[1]].innerText
        //     ,boxes[pattern[2]].innerText
        // );
    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;
        if (pos1Val !="" && pos2Val !="" && pos3Val !=""){
            if(pos1Val ===pos2Val && pos2Val ===pos3Val){
                console.log("winner is " , pos1Val);
                showWinner(pos1Val);
            }
            
        }
    }
}
newGameBtn.addEventListener("click", resetGame);
resetButton.addEventListener("click",resetGame);