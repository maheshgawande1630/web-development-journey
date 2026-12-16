
// callback hell


// let h1=document.querySelector("h1");

// function changeColor(color, delay, nextColorChange){
//     setTimeout( ()=>{
//         h1.style.color=color;
//         nextColorChange();
//     },delay);
// }



// changeColor("red",1000,()=>{
//     changeColor("yellow",1000,()=>{
//         changeColor("green",1000)
//     });
// });


let h1 = document.querySelector("h1");

function colorChange(color,delay,nextColorChange){
    setTimeout( ()=> {
        h1.style.color = color;
        if(nextColorChange) nextColorChange();
    },delay);
}

colorChange("red",1000,()=>{
    colorChange("yellow",1000,()=>{
        colorChange("green",1000,()=>{
            colorChange("black",1000,()=>{
                colorChange("orange",1000,()=>{
                    colorChange("gray",1000)
                });
            });
        });
    });
});


