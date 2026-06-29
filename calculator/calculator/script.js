let output= document.getElementById("display");

let zero =document.getElementById("zero");
let one =document.getElementById("one");
let two =document.getElementById("two");
let three =document.getElementById("three");
let four =document.getElementById("four");
let five =document.getElementById("five");
let six =document.getElementById("six");
let seven =document.getElementById("seven");
let eight =document.getElementById("eight");
let nine =document.getElementById("nine");

// operators
let add = document.getElementById("add");
let sub = document.getElementById("sub");
let mul = document.getElementById("mul");
let divide = document.getElementById("divide");
let dot = document.getElementById("dot");

// actions buttons
let clear = document.getElementById("clear");
let del = document.getElementById("del");
let equal = document.getElementById("equals");
let root = document.getElementById("root");
 
let displaystring= "";
function addInput(value){
    displaystring += value;
    output.innerText = displaystring;
// cssMaintain(false);
}

one. addEventListener("click",() => {
    addInput(1);
}) ;
two. addEventListener("click",() => {
    addInput(2);
}) ;
three. addEventListener("click",() => {
    addInput(3);
}) ;
four. addEventListener("click",() => {
    addInput(4);
}) ;
five. addEventListener("click",() => {
    addInput(5);
}) ;
six. addEventListener("click",() => {
    addInput(6);
}) ;
seven. addEventListener("click",() => {
    addInput(7);
}) ;
eight. addEventListener("click",() => {
    addInput(8);
}) ;
nine. addEventListener("click",() => {
    addInput(9);
}) ;
zero. addEventListener("click",() => {
    addInput(0);
}) ;

add.addEventListener("click", () => addInput("+"));
sub.addEventListener("click", () => addInput("-"));
mul.addEventListener("click", () => addInput("*"));
divide.addEventListener("click", () => addInput("/"));
dot.addEventListener("click", () => addInput("."));


// for equals to operator 
equal.addEventListener("click",() =>{
    if (displaystring !==""){
        displaystring = eval(displaystring).toString();
        output.innerText = displaystring;
    }
});

// for clear 
clear.addEventListener("click", () =>{
    displaystring = "";
    output.innerText = "0";
});

// for the del button
del.addEventListener("click",() => {
    displaystring = displaystring.slice(0,-1);
    if (displaystring=== ""){
        output.innerText = "0";
    }
    else{
        output.innerText = displaystring;
    }
})

// for  square root 
root.addEventListener("click",()=>{
    if (displaystring !==""){
        displaystring=Math.sqrt(eval(displaystring)).toString();
        output.innerText = displaystring;
    }
})

