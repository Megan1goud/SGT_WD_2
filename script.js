const screen = document.getElementById("screen");

function append(value){
screen.value += value;
}

function clearScreen(){
screen.value = "";
}

function deleteLast(){
screen.value = screen.value.slice(0,-1);
}

function calculate(){

if(screen.value==="") return;

try{

let expression = screen.value.replace(/%/g,"/100");

screen.value = eval(expression);

}catch{

screen.value = "Error";

setTimeout(()=>{
screen.value="";
},1000);

}

}

document.addEventListener("keydown",function(e){

if((e.key>="0" && e.key<="9") ||
e.key==="+" ||
e.key==="-" ||
e.key==="*" ||
e.key==="/" ||
e.key==="." ||
e.key==="(" ||
e.key===")"){

append(e.key);

}

else if(e.key==="Enter"){

e.preventDefault();

calculate();

}

else if(e.key==="Backspace"){

deleteLast();

}

else if(e.key==="Escape"){

clearScreen();

}

else if(e.key==="%"){

append("%");

}

});