let input=document.querySelector("#input");
let btn=document.querySelector("#item");
let ul=document.querySelector("ul");

btn.addEventListener("click",function(){

    let newli=document.createElement("li");
    newli.innerText=input.value;
    input.value="";
    ul.appendChild(newli);

    let newBtn=document.createElement("button");
    newBtn.innerText="Delete";
    newBtn.classList.add("delete");
    newli.appendChild(newBtn);

    let newCheck=document.createElement("input");
    newCheck.type = "checkbox";
    newCheck.innerText="Purchased";
    newli.appendChild(newCheck);

})