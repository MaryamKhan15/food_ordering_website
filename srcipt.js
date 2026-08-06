// =========================
// Foodie Express Script
// =========================

// Cart Counter
let cartCount = 0;

// Add To Cart
function addCart() {
    cartCount++;

    document.getElementById("count").innerText = cartCount;

    alert("Item added to cart successfully!");
}

// Contact Form
const form = document.querySelector("form");

if(form){

form.addEventListener("submit",function(e){

e.preventDefault();

const name=document.querySelector('input[type="text"]').value;

const email=document.querySelector('input[type="email"]').value;

const message=document.querySelector("textarea").value;

if(name===""||email===""||message===""){

alert("Please fill all fields.");

return;

}

alert("Thank you! Your message has been sent.");

form.reset();

});

}

// Smooth Animation on Scroll
const cards=document.querySelectorAll(".card");

window.addEventListener("scroll",()=>{

cards.forEach(card=>{

const cardTop=card.getBoundingClientRect().top;

if(cardTop<window.innerHeight-100){

card.style.opacity="1";
card.style.transform="translateY(0)";

}

});

});

// Initial Card Style
cards.forEach(card=>{

card.style.opacity="0";

card.style.transform="translateY(50px)";

card.style.transition=".6s";

});

// Navbar Background Change
window.addEventListener("scroll",()=>{

const nav=document.querySelector("nav");

if(window.scrollY>50){

nav.style.background="#222";

}else{

nav.style.background="rgba(255,255,255,.15)";

}

});

// Hero Button Animation
const heroBtn=document.querySelector(".hero button");

if(heroBtn){

heroBtn.addEventListener("mouseover",()=>{

heroBtn.style.transform="scale(1.08)";

});

heroBtn.addEventListener("mouseout",()=>{

heroBtn.style.transform="scale(1)";

});

}

// Fake Order Function
function placeOrder(){

if(cartCount===0){

alert("Your cart is empty!");

return;

}

alert("🎉 Order Placed Successfully!");

cartCount=0;

document.getElementById("count").innerText=0;

}

// Search Function (Future Menu Page)
function searchFood(){

let input=document.getElementById("search").value.toLowerCase();

let cards=document.querySelectorAll(".card");

cards.forEach(card=>{

let title=card.querySelector("h3").innerText.toLowerCase();

if(title.includes(input)){

card.style.display="block";

}else{

card.style.display="none";

}

});

}

// Login Validation (For login.html)
function login(){

let email=document.getElementById("email").value;

let password=document.getElementById("password").value;

if(email===""||password===""){

alert("Please fill all fields.");

}else{

alert("Login Successful!");

}

}

// Signup Validation (For signup.html)
function signup(){

let username=document.getElementById("username").value;

let email=document.getElementById("email").value;

let password=document.getElementById("password").value;

let confirm=document.getElementById("confirm").value;

if(username===""||email===""||password===""||confirm===""){

alert("Please fill all fields.");

return;

}

if(password!==confirm){

alert("Passwords do not match!");

return;

}

alert("Account Created Successfully!");

}

// Admin Status Update
function updateStatus(status){

alert("Order Status Updated to: " + status);

}
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

document.querySelectorAll("#nav-links a").forEach(link=>{
    link.addEventListener("click",()=>{
        navLinks.classList.remove("active");
    });
});