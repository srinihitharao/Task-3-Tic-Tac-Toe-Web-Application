const board=
document.getElementById("board");

const turn=
document.getElementById("turn");

const mode=
document.getElementById("mode");

const symbol=
document.getElementById("symbol");

let cells=
Array(9).fill("");

let gameOver=false;

let player="X";

const winPatterns=[

[0,1,2],
[3,4,5],
[6,7,8],

[0,3,6],
[1,4,7],
[2,5,8],

[0,4,8],
[2,4,6]

];

function draw(){

board.innerHTML="";

cells.forEach(
(value,index)=>{

const cell=
document.createElement("div");

cell.className="cell";

cell.innerText=value;

cell.onclick=
()=>move(index);

board.appendChild(cell);

});

}

function move(index){

if(
cells[index]||
gameOver
)return;

cells[index]=player;

draw();

if(checkWin()){

turn.innerText=
player+" Wins";

gameOver=true;

return;

}

if(
!cells.includes("")
){

turn.innerText=
"Draw";

return;

}

player=
player==="X"?"O":"X";

turn.innerText=
"Player "+player+
" Turn";

if(

mode.value==="computer"

&&

player!==symbol.value

){

setTimeout(
computerMove,
400
);

}

}

function computerMove(){

const empty=

cells
.map(
(v,i)=>
v===""?i:null
)
.filter(
v=>v!==null
);

if(
empty.length===0
)return;

const move=

empty[
Math.floor(
Math.random()
*empty.length
)
];

cells[move]=player;

draw();

if(checkWin()){

turn.innerText=
"Computer Wins";

gameOver=true;

return;

}

if(
!cells.includes("")
){

turn.innerText=
"Draw";

return;

}

player=
player==="X"?"O":"X";

turn.innerText=
"Player Turn";

}

function checkWin(){

return winPatterns.some(

pattern=>{

const[a,b,c]=pattern;

return(

cells[a]
&&

cells[a]===cells[b]

&&

cells[b]===cells[c]

);

}

);

}

function restart(){

cells=
Array(9).fill("");

gameOver=false;

player="X";

turn.innerText=

"Player X Turn";

draw();

}

draw();