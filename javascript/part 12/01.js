//JSON 
//accessing and using methods on JSON data

//JSON.parse(data)  converts json data into js object
//JSON.stringify(json) converts js object into JSON data


let jsonreq = '{"fact":"Siamese kittens are born white because of the heat inside the mothers uterus before birth. This heat keeps the kittens hair from darkening on the points.","length":155}';

let validreq = JSON.parse(jsonreq);
console.log(validreq);
console.log(validreq.fact);



