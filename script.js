let boxes=document.querySelectorAll(".box");
let reset=document.querySelector("#re");
let newGameBtn=document.querySelector("#new");
let msgCont=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");

let turno=true;
const winPatterns =[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

const resetGame = () =>{
    enableBoxes();
    msgCont.classList.add("hide");
}

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        console.log("click"); 
        if(turno){
            box.innerText="X";
            turno=false;
        }else{
            box.innerText="O";
            turno=true;
        }
        box.disabled=true;

        checkWinner();
    });
});
const disableBoxes = () =>{
    for(let box of boxes){
        box.disabled=true;
    }
}
const enableBoxes = () =>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
}
const showWinner = (winner) =>{
    msg.innerText=`Congratulations..!,winner is ${winner}`
    msgCont.classList.remove("hide");
    disableBoxes();

}
const checkWinner = () =>{
    for(let pattern of winPatterns){
        let pos1=boxes[pattern[0]].innerHTML;
        let pos2=boxes[pattern[1]].innerHTML;
        let pos3=boxes[pattern[2]].innerHTML;
        if(pos1 !="" && pos2!="" && pos3 !=""){
            if(pos1===pos2 && pos2===pos3){
                console.log("winner", pos1);
                showWinner(pos1);
            }
        }
    }
};

newGameBtn.addEventListener("click",resetGame);
reset.addEventListener("click",resetGame);

