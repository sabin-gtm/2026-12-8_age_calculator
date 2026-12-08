let input = document.querySelector("input");
let button = document.querySelector("button");
let span = document.querySelector("span");

button.addEventListener("click",(event)=>{
    let a = new Date(input.value);
    let b = new Date();
    let c = (b-a)/(1000*60*60*24*365);
    
    span.innerText = Math.floor(c);
})