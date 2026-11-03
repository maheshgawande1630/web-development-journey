let input=document.querySelector("#input");
let btn=document.querySelector("#item");
let ul=document.querySelector("ul");
let body=document.querySelector("body");
let p=document.querySelector("p");
let count=0;

btn.addEventListener("click",function(){

    let trimmed=input.value.trim();

    if(trimmed!= ""){

    let newli=document.createElement("li");
    newli.innerText=input.value.trim();
    input.value="";
    ul.appendChild(newli);
    count++;
    p.innerText=`Current items in list :${count}`;
    
    
    
    let newBtn=document.createElement("button");
    newBtn.innerText="Delete";
    newBtn.classList.add("delete");
    newli.appendChild(newBtn);

    let newCheck=document.createElement("input");
    newCheck.type = "checkbox";

    newCheck.addEventListener("click",function(){
         
         if(newCheck.checked==true){
           newli.classList.add("linethrough");
        }
        else{
            newli.classList.remove("linethrough");
        }
    });


    let span=document.createElement("span");
    span.textContent="Purchased";
    newli.append(span);
    newli.append(newCheck);
    
    }

});

ul.addEventListener("click", function(event) {
    if (event.target.classList.contains("delete")) {
        let listItem = event.target.parentElement;
        listItem.remove();
        count--;
        p.innerText=(`current items in list : ${count}`);
    }
    
});









