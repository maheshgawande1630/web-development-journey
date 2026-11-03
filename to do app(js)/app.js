let btn=document.querySelector("#btn");
let h1=document.querySelector("h1");
let input=document.querySelector("input");
let ul=document.querySelector("ul");

btn.addEventListener("click",function(){

   let newli=document.createElement("li");
   newli.innerText=input.value;

   let delbtn=document.createElement("button");
   delbtn.innerText="delete";
   delbtn.classList.add("delete");
   newli.appendChild(delbtn);

   input.value="";
   ul.appendChild(newli);

});

ul.addEventListener("click",function(event){
    if(event.target.nodeName=="BUTTON"){
        let listItem=event.target.parentElement;
        listItem.remove();
        console.log("Deleted");
    }

})

