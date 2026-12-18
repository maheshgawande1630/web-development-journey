//await keyword

let h1 = document.querySelector("h1");

function colorChange(color,delay){
    return new Promise((resolve,reject) => {
        setTimeout(() => {

            let num = (Math.floor(Math.random()*5));
            if(num>3){
                reject("promise rejected");
            }
          
            h1.style.color = color;
            resolve("color changed ");
        },1000);
    })
};
async function call(){

    try{
     await colorChange("red",1000);
     await colorChange("blue",1000);
     await colorChange("orange",1000);
     await colorChange("brown",1000);
    }catch(err){
        console.log("error caught");
        console.log(err);
    }

let a = 5;
console.log(a);
}

call();

