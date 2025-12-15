// Sticky Nav bar Menu JS Code
let nav = document.querySelector("nav");
let scrollBtn = document.querySelector(".scroll-button a");
console.log(scrollBtn);
let val;
window.onscroll = function() {
  if(document.documentElement.scrollTop > 20){
    nav.classList.add("sticky");
    scrollBtn.style.display = "block";
  }else{
    nav.classList.remove("sticky");
    scrollBtn.style.display = "none";
  }
}

//typing
new Typed(".input", {
    strings: ["Frontend Developer", "Web Developer", "UI/UX Designer"],
    typeSpeed: 70, 
    backSpeed: 55, 
    loop: true      
});


// Side NavIgation Menu JS Code
let body = document.querySelector("body");
let navBar = document.querySelector(".navbar");
let menuBtn = document.querySelector(".menu-btn");
let cancelBtn = document.querySelector(".cancel-btn");
menuBtn.onclick = function(){
  navBar.classList.add("active");
  menuBtn.style.opacity = "0";
  menuBtn.style.pointerEvents = "none";
  body.style.overflow = "hidden";
  scrollBtn.style.pointerEvents = "none";
}
cancelBtn.onclick = function(){
  navBar.classList.remove("active");
  menuBtn.style.opacity = "1";
  menuBtn.style.pointerEvents = "auto";
  body.style.overflow = "auto";
  scrollBtn.style.pointerEvents = "auto";
}

// Side Navigation Bar Close While We Click On Navigation Links
let navLinks = document.querySelectorAll(".menu li a");
for (var i = 0; i < navLinks.length; i++) {
  navLinks[i].addEventListener("click", function () {
    navBar.classList.remove("active");
    menuBtn.style.opacity = "1";
    menuBtn.style.pointerEvents = "auto";
    document.body.style.overflow = "auto";
    scrollBtn.style.pointerEvents = "auto"; 
  });
}


//animations for the contents in my page
const sections = document.querySelectorAll("section");

window.addEventListener("scroll",() => {
  sections.forEach(section => {
    const rect = section.getBoundingClientRect();

    if(rect.top < window.innerHeight && rect.bottom > 0){
        section.classList.add("active");
      }else{
        section.classList.remove("active");
      }
    });
  });



   const form = document.getElementById("contactForm");
   const floatingThank = document.getElementById("floatingThank");

   form.addEventListener("submit", function (e) {
     if (window.location.hostname.includes("netlify.app")) {
       e.preventDefault();

       const formData = new FormData(form);

       fetch("/", {
         method: "POST",
         body: formData,
       })
         .then(() => {
           // Show floating popup
           floatingThank.style.display = "block";

           // Fade out after 4 seconds
           setTimeout(() => {
             floatingThank.style.transition = "opacity 0.5s";
             floatingThank.style.opacity = 0;
             setTimeout(() => {
               floatingThank.style.display = "none";
               floatingThank.style.opacity = 1;
             }, 500);
           }, 4000);

           // Reset form
           form.reset();
         })
         .catch((error) => alert("Form submission failed: " + error));
     }
   });