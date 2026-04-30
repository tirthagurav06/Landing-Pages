/* ELITE TECH WEBSITE SCRIPT */

// GET STARTED
function welcome(){
alert("Welcome to Elite Tech IT Consultation & Services 🚀");
}

// LOGIN
function loginAlert(){
alert("Login System Coming Soon!");
}

// CONTACT FORM
function sendMessage(event){

event.preventDefault();

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let message = document.getElementById("message").value;

if(name === "" || email === "" || message === ""){
alert("Please fill all fields");
return;
}

alert("Thank you " + name + " ✅ Message Sent Successfully!");

document.querySelector("form").reset();
}

/* SMOOTH SCROLL */
document.querySelectorAll('a[href^="#"]').forEach(anchor=>{
anchor.addEventListener("click",function(e){
e.preventDefault();

document.querySelector(
this.getAttribute("href")
).scrollIntoView({
behavior:"smooth"
});
});
});

/* SCROLL ANIMATION */
window.addEventListener("scroll",()=>{
let cards=document.querySelectorAll(".card");

cards.forEach(card=>{
let position=card.getBoundingClientRect().top;
let screenHeight=window.innerHeight;

if(position < screenHeight - 100){
card.style.opacity="1";
card.style.transform="translateY(0)";
}
});
});