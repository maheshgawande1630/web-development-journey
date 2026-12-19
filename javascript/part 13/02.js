//getting random dog img


let btn=document.querySelector("button");
btn.addEventListener("click", async ()=>{
    let link=await getImg();

    let img=document.querySelector("#result");
    img.setAttribute("src", link);
})

let url="https://dog.ceo/api/breeds/image/random";

async function getImg(){

    try{
        let img=await axios.get(url);
        console.log(img.data.message);
        return img.data.message;
    }catch(err){
        console.log("Error : ", err);
        return "No img found";
    }
    
    
}
