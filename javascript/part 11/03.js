// callback hell


let h1 = document.querySelector("h1");

function colorChange(color, delay){
    return new Promise((resolve,reject)=>{
        setTimeout( ()=> {
        h1.style.color = color;
        resolve("color successfully changed")
    },delay);
    })
}

colorChange("red",1000)
.then(()=>{
    console.log("red color changed");
    return colorChange("green",1000);
});
.then(()=.{
    console.log("green color changed");
    return colorChange("blue",1000);
});
.then(()=>{
    console.log("orange color changed");
    return colorChange("yellow",1000);
});
.then(()=>{
    console.log("orange color changed");
});





// colorChange("red",1000,()=>{
//     colorChange("yellow",1000,()=>{
//         colorChange("green",1000,()=>{
//             colorChange("black",1000,()=>{
//                 colorChange("orange",1000,()=>{
//                     colorChange("gray",1000)
//                 });
//             });
//         });
//     });
// });

