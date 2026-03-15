// Dynamic Projects

let projects = [
{title:"Student System",desc:"C++ OOP project"},
{title:"Air Ticket System",desc:"Booking system project"},
{title:"Image Classifier",desc:"Machine learning KNN"}
];

let list=document.getElementById("projectList");

projects.forEach(p=>{
list.innerHTML += `
<div class="project">
<h3>${p.title}</h3>
<p>${p.desc}</p>
</div>
`;
});


// Form validation

document.getElementById("form").addEventListener("submit",function(e){

e.preventDefault();

let name=document.getElementById("name").value;
let email=document.getElementById("email").value;
let subject=document.getElementById("subject").value;
let message=document.getElementById("message").value;

if(name=="" || email=="" || subject=="" || message==""){
document.getElementById("error").innerText="All fields required";
}
else if(!email.includes("@")){
document.getElementById("error").innerText="Invalid email";
}
else{
alert("Form submitted!");
}

});


// Dark mode

function toggleMode(){

document.body.classList.toggle("dark");

}


// Scroll to top button

window.onscroll=function(){

if(document.documentElement.scrollTop>100){
document.getElementById("topBtn").style.display="block";
}else{
document.getElementById("topBtn").style.display="none";
}

};

function topFunction(){
window.scrollTo({top:0,behavior:"smooth"});
}