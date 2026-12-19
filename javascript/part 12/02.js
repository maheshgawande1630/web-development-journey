//First API call

// let url = "https://catfact.ninja/fact";

// fetch(url)
//     .then((res)=>{
//         return res.json();
//     })
//     .then((data)=>{
//         console.log("data 1 - ", data.fact);
//         return fetch(url);
//     })
//     .then((res)=>{
//         return res.json();
//     })
//     .then((data2)=>{
//         console.log("data 2 - ", data2.fact);
//     })
//     .catch((err =>{
//         console.log("Error", err);
//     }));

let url = "https://catfact.ninja/fact";

async function getFacts(){

    try {
    let res = await fetch(url);
    let data = await res.json();
    console.log("fact 1 : ",data.fact);

    let res2 = await fetch(url);
    let data2 = await res2.json();
    console.log("fact 2 : ", data2.fact);

    }catch(err){
        console.log("Error : ", err);
    }
   
    console.log("bye..!!");
}

getFacts()