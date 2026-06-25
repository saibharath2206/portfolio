function scrollToSection(){

document
.getElementById("about")
.scrollIntoView({
behavior:"smooth"
});

}

document
.getElementById("contactForm")
.addEventListener("submit",function(e){

e.preventDefault();

let name=document.getElementById("name").value;

let email=document.getElementById("email").value;

let password=document.getElementById("password").value;

if(name==""){

alert("Enter Name");

return;

}

let emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!emailPattern.test(email)){

alert("Invalid Email");

return;

}

if(password.length<6){

alert("Password should contain at least 6 characters");

return;

}

alert("Form Submitted Successfully");

});