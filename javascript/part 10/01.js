//DOM Events

// 1.onclick

let btns=document.querySelectorAll("button");


for(btn of btns){
    btn.onclick = sayHello;
}

function sayHello(){
    alert("hello>>>");
}

//2.onmouseenter

for(btn of btns){
    btn.onmouseenter=sayEnter;
}

function sayEnter(){
    console.log("you entered into button :");
}
