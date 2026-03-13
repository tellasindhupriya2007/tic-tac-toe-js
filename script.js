let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector(".reset");
let newGameBtn=document.querySelector(".new-game");
let msgcontainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");
let scoreX=document.querySelector("#score-x");
let scoreO=document.querySelector("#score-o");
let turnO=true;//playerX,playerO

const winpatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8] 
];
const resetGame=()=>
{
    turnO=true;
    enableboxes();
    msgcontainer.classList.add("hide");
    scoreX.innerText="0";
    scoreO.innerText="0";


}
const startNewGame=()=>
{
    turnO=true;
    enableboxes();
    msgcontainer.classList.add("hide");

}
boxes.forEach((box) =>
    {
    box.addEventListener("click",() =>
        {
        if(turnO)
        {
            box.innerText="O";
            box.style.color="lightblue"
            box.style.fontWeight="bold";
            turnO=false;
        }
        else
        {
            box.innerText="X";
            box.style.color="lightcoral";
            box.style.fontWeight="bold";
            turnO=true;
        }
        box.disabled=true;
        checkwinner();
        });
        

    });
    const disableboxes=() =>
    {
        boxes.forEach((box) => (box.disabled=true));
    };
    const enableboxes=() =>
    {
        boxes.forEach((box) => (box.disabled=false));
        boxes.forEach((box) => (box.innerText=""));

    };
    const showWinner=(winner)=>
    {
       
        msg.innerText=`Congratulations ! Winner is ${winner}`;
        msgcontainer.classList.remove("hide");
        disableboxes();
    }
    const showscore=(winner) =>
    { 
        if(winner=='X')
        {
            scoreX.innerText=parseInt(scoreX.innerText)+1;
            
        }
        else {
            scoreO.innerText=parseInt(scoreO.innerText)+1;
           
        }
    }
    const checkwinner =() =>{
        let winnerFound=false;
        for(let pattern of winpatterns)
        {
            let pos1=boxes[pattern[0]].innerText;
            let pos2=boxes[pattern[1]].innerText;
            let pos3=boxes[pattern[2]].innerText;
            if(pos1!=""&& pos2!=""&&pos3!="")
            {
                if(pos1===pos2 && pos2==pos3)
                {
                    console.log("Winner is",pos1);
                    showWinner(pos1);
                    showscore(pos1);
                    winnerFound=true;
                    return;
                }
            }
        }
        if(!winnerFound)
        {
            checkDraw();
        }

    };
    const showDraw=() =>
    {
            msg.innerText="It's a draw!";
            msgcontainer.classList.remove("hide");
            disableboxes();
    };
    const checkDraw=()=>
    {
        let filled = 0;
        boxes.forEach((box) =>
        {
            if(box.innerText!=="")
            {
                filled++;
            }
        });
        if(filled===9)
        {
            showDraw();
        }
     }
       
    resetbtn.addEventListener("click",resetGame);
    newGameBtn.addEventListener("click",startNewGame);