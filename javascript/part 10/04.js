
//keyboard events


let inp=document.querySelector("input");

inp.addEventListener("keydown",function(event){
    console.dir(event);
    if(event.key=="ArrowDown"){
        console.log("charecter moves down");
    }
    else if(event.key=="ArrowUp"){
        console.log("charecter moves up");
    }
    else if(event.key=="ArrowLeft"){
        console.log("charecter moves left");
    }
    else if(event.key=="ArrowRight"){
        console.log("charecter moves right");
    }
})