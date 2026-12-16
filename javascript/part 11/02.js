// promise to tackel callback hell

// function saveToDb(data,success,failure){
//     let internetSpeed = Math.floor(Math.random() * 10 + 1);
    
//     if(internetSpeed>4){
//         success();
//     }else{
//         failure();
//     }
// }

// saveToDb("Data 1", () => {
//     console.log("Data1 saved successfully !!");

//     saveToDb("Data 2", () => {
//         console.log("Data2 saved successfully !!");

//         saveToDb("Data 3", () => {
//             console.log("Data3 saved successfully !!");
//         }, () => {
//             console.log("slow network connection Data3 not saved .. Try again !!");
//         });

//     }, () => {
//         console.log("slow network connection Data2 not saved .. Try again !!");
//     });

// }, () => {
//     console.log("slow network connection Data1 not saved .. Try again !!");
// });




function saveToDB(data){
    return new Promise ((resolve,reject)=>{
        let internetSpeed = Math.floor(Math.random() * 10 + 1);

    if(internetSpeed>4){
        resolve("data saved successfully");
        saveToDB("d2");
        saveToDB("d3");
    }else{
        reject("slow network connectoin data not saved ");
    }
    });
}
