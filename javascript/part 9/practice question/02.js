//Create a new input and button element on the page using JavaScript only. Set the text of button to “Click me”


let body=document.querySelector("body");

let input=document.createElement("input");
let button=document.createElement("button");
button.innerText="click me ";
body.append(input);
body.append(button);


//Add following attributes to the element :
// - Change placeholder value of input to “username”
// - Change the id of button to “btn

input.placeholder="username";
button.setAttribute("id","btn");

//Access the btn using the querySelector and button id.
//Change the button background color to blue and text color to white.
let btn=document.querySelector("#btn");
btn.classList.add("bgcolor");

let h1=document.createElement("h1");
body.append(h1);
h1.innerText="Dom Practical";
h1.classList.add("dom");

let p=document.createElement("p");
body.append(p);
p.innerHTML="Apna College <b>Delta</b> Practice";
