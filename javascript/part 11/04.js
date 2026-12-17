
// async keyword


async function demo(){

    // throw "error 404 page not found ";
    return "hello !";

}

    demo()
        .then((result)=>{
            console.log("promise was resolved");
            console.log("result was : ", result);
        })
        
        .catch((err)=>{
            console.log("promise rejected", err);
        });
