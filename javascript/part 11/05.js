//await keyword

let h1 = document.querySelector("h1");

function colorChange(color,delay){

    return new Promise(setTimeout(()=>{
        h1.style.color = color ; 
    },delay));

};

async function call(){
await colorChange("red",1000);
await colorChange("blue",1000);
await colorChange("orange",1000);
await colorChange("brown",1000);
}

call();

